const API_BASE_URL = 'https://habbo-avatar-viewer-api-vtpc.onrender.com';

/** Consulta o perfil completo na API já utilizada pelo projeto original. */
export async function fetchFullProfile(username) {
  const response = await fetch(`${API_BASE_URL}/profile/${username}`);

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'Erro na API');
  }

  return response.json();
}
