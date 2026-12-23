import { useRef } from 'react';
import { useBootstrapTooltips } from '../hooks/useBootstrapTooltips.js';
import { badgeTooltipContent } from '../utils/profileUtils.js';

export default function BadgesTab({
  badges,
  searchTerm,
  onSearchChange,
  hideAchievements,
  onToggleAchievements,
}) {
  const listRef = useRef(null);
  useBootstrapTooltips(listRef, badges);

  return (
    <div className="secondaryBox tab-pane fade" id="tab-badges">
      <div className="tab-header">
        <h1 id="badgesTitle">Emblemas ({badges.length}):</h1>
        <div className="tab-buttons">
          <input
            type="text"
            id="badge-search"
            placeholder="Buscar emblemas..."
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
          />
          <button
            id="toggleAchBtn"
            className={`btn btn-sm btn-outline-secondary${hideAchievements ? ' active' : ''}`}
            type="button"
            title={hideAchievements ? 'Mostrar conquistas' : 'Ocultar conquistas'}
            onClick={onToggleAchievements}
          >
            <img src={`assets/images/achievements.png`} alt="" title="Esconder conquistas" />
          </button>
        </div>
      </div>
      <div id="badges-list" ref={listRef}>
        {badges.map((badge, index) => (
          <div
            className="badge-slot position-relative"
            key={`${badge.code}-${index}`}
            data-bs-toggle="tooltip"
            data-bs-html="true"
            data-bs-title={badgeTooltipContent(badge, true)}
          >
            <img src={`https://images.habbo.com/c_images/album1584/${badge.code}.png`} alt={badge.name || badge.code} />
            {badge.isNew && (
              <span className="position-absolute top-0 start-100 translate-middle p-2 bg-danger border border-light rounded-circle" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
