import { useRef } from 'react';
import { useBootstrapTooltips } from '../hooks/useBootstrapTooltips.js';

export default function GroupsTab({ groups }) {
  const listRef = useRef(null);
  useBootstrapTooltips(listRef, groups);

  return (
    <div className="secondaryBox tab-pane fade" id="tab-groups">
      <div className="tab-header">
        <h1 id="groupsTitle">Grupos ({groups.length}):</h1>
      </div>
      <div id="groups-list" className="groups-grid" ref={listRef}>
        {groups.map((group, index) => (
          <div className="group-card" key={`${group.roomId}-${group.badgeCode}-${index}`}>
            <img
              className="group-badge"
              src={`https://www.habbo.com.br/habbo-imaging/badge/${group.badgeCode}.gif`}
              alt={`Emblema do grupo ${group.name}`}
            />
            <div className="group-info">
              <strong>{group.name}</strong>
              <span>{group.description || ''}</span>
              <div className="group-colors">
                <div className="color-box" style={{ background: `#${group.primaryColour}` }} title={`Primária #${group.primaryColour}`} />
                <div className="color-box" style={{ background: `#${group.secondaryColour}` }} title={`Secundária #${group.secondaryColour}`} />
              </div>
              <a
                href={`https://www.habbo.com.br/hotel?room=${group.roomId}`}
                className="btn btn-icon"
                target="_blank"
                rel="noreferrer"
                data-bs-toggle="tooltip"
                data-bs-title="Ir para quartel do grupo"
                aria-label={`Abrir grupo ${group.name}`}
              >
                <img src={`${import.meta.env.BASE_URL}assets/images/goTo.png" alt="Abrir`} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
