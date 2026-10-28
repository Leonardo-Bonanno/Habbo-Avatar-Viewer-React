export default function BackToTop({ visible }) {
  return (
    <button
      id="backToTop"
      className="back-to-top"
      title="Voltar ao topo"
      type="button"
      style={{ display: visible ? 'flex' : 'none' }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      ↑
    </button>
  );
}
