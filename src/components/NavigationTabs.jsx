const tabs = [
  { id: "tab-badges", title: "Emblemas", image: "achievements.png", alt: "Emblemas",},
  { id: "tab-friends", title: "Amigos", image: "friends.png", alt: "Amigos" },
  { id: "tab-rooms", title: "Quartos", image: "rooms.png", alt: "Quartos" },
  { id: "tab-groups", title: "Grupos", image: "group.png", alt: "Grupos" },
];

export default function NavigationTabs({ onShowLevel, onShowAchievements }) {
  return (
    <div className="nav buttons-area">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className="btn-icon"
          data-bs-toggle="tab"
          data-bs-target={`#${tab.id}`}
          type="button"
          title={tab.title}
        >
          <img src={`${import.meta.env.BASE_URL}assets/images/${tab.image}`} alt={tab.alt} />
        </button>
      ))}
      <button
        className="btn-icon"
        title="Progresso de nível"
        id="btnLevel"
        type="button"
        data-bs-toggle="modal"
        data-bs-target="#levelModal"
        onClick={onShowLevel}
      >
        <img src={`${import.meta.env.BASE_URL}assets/images/levelProgression.png`} alt="Nível" />
      </button>
      <button
        className="btn-icon"
        title="Conquistas"
        id="btnAchievements"
        type="button"
        data-bs-toggle="modal"
        data-bs-target="#achievementsModal"
        onClick={onShowAchievements}
      >
        <i className="bi bi-trophy" />
      </button>
    </div>
  );
}
