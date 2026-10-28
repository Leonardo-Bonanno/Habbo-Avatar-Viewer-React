import { access, copyFile, mkdir, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const repository = 'Leonardo-Bonanno/Habbo-Avatar-Viewer';
const branch = 'main';
const rootDirectory = process.cwd();
const publicDirectory = path.join(rootDirectory, 'public');
const requiredFiles = [
  path.join(publicDirectory, 'style.css'),
  ...[
    'avatarPlaceholder.png',
    'achievements.png',
    'friends.png',
    'rooms.png',
    'group.png',
    'levelProgression.png',
    'box.png',
    'goTo.png',
    'roomPlaceholder.png',
    'hotelView.png',
  ].map((fileName) => path.join(publicDirectory, 'assets', 'images', fileName)),
];

async function exists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function copyDirectory(source, destination) {
  if (!(await exists(source))) return false;
  await mkdir(destination, { recursive: true });
  const entries = await readdir(source, { withFileTypes: true });
  for (const entry of entries) {
    const from = path.join(source, entry.name);
    const to = path.join(destination, entry.name);
    if (entry.isDirectory()) await copyDirectory(from, to);
    else if (entry.isFile()) await copyFile(from, to);
  }
  return true;
}

async function prepareFromExistingCheckout() {
  const localAssets = path.join(rootDirectory, 'assets');
  const localCss = path.join(rootDirectory, 'style.css');
  if (await exists(path.join(localAssets, 'images', 'avatarPlaceholder.png')) && await exists(localCss)) {
    await mkdir(publicDirectory, { recursive: true });
    await copyDirectory(localAssets, path.join(publicDirectory, 'assets'));
    await copyFile(localCss, path.join(publicDirectory, 'style.css'));
    const localFonts = path.join(localAssets, 'fonts');
    await copyDirectory(localFonts, path.join(publicDirectory, 'fonts'));
    return true;
  }
  return false;
}

async function downloadFromGitHub() {
  const treeUrl = `https://api.github.com/repos/${repository}/git/trees/${branch}?recursive=1`;
  const response = await fetch(treeUrl, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'Habbo-Avatar-Viewer-React-asset-setup',
    },
  });

  if (!response.ok) {
    throw new Error(`Não foi possível consultar os arquivos do repositório original (HTTP ${response.status}).`);
  }

  const treeData = await response.json();
  const assets = (treeData.tree || []).filter((item) => (
    item.type === 'blob' && (item.path === 'style.css' || item.path.startsWith('assets/'))
  ));

  await mkdir(publicDirectory, { recursive: true });

  for (const item of assets) {
    const outputPath = item.path === 'style.css'
      ? path.join(publicDirectory, 'style.css')
      : path.join(publicDirectory, item.path);

    if (await exists(outputPath)) continue;

    const rawUrl = `https://raw.githubusercontent.com/${repository}/${branch}/${item.path}`;
    const fileResponse = await fetch(rawUrl);
    if (!fileResponse.ok) {
      throw new Error(`Falha ao baixar ${item.path} (HTTP ${fileResponse.status}).`);
    }

    await mkdir(path.dirname(outputPath), { recursive: true });
    const arrayBuffer = await fileResponse.arrayBuffer();
    await writeFile(outputPath, Buffer.from(arrayBuffer));

    if (item.path.startsWith('assets/fonts/')) {
      const fontCopy = path.join(publicDirectory, 'fonts', path.basename(item.path));
      await mkdir(path.dirname(fontCopy), { recursive: true });
      await copyFile(outputPath, fontCopy);
    }
  }
}

async function main() {
  if (await Promise.all(requiredFiles.map(exists)).then((results) => results.every(Boolean))) {
    console.log('CSS e imagens originais já estão disponíveis em public/.');
    return;
  }

  if (await prepareFromExistingCheckout()) {
    console.log('CSS e imagens copiados do projeto original local.');
    return;
  }

  try {
    await downloadFromGitHub();
    console.log('CSS, fontes e imagens originais baixados para public/.');
  } catch (error) {
    console.error('\nNão consegui baixar os recursos visuais do repositório original.');
    console.error('Verifique sua conexão com a internet ou copie as pastas assets/ e o arquivo style.css do projeto original para esta pasta.');
    console.error(error.message);
    process.exitCode = 1;
  }
}

main();
