import { useRef } from 'react';
import { useBootstrapTooltips } from '../hooks/useBootstrapTooltips.js';

const ROOM_PLACEHOLDER = `${import.meta.env.BASE_URL}assets/images/roomPlaceholder.png`;

export default function RoomsTab({ rooms }) {
  const listRef = useRef(null);
  useBootstrapTooltips(listRef, rooms);

  return (
    <div className="secondaryBox tab-pane fade" id="tab-rooms">
      <div className="tab-header">
        <h1 id="roomsTitle">Quartos ({rooms.length})</h1>
      </div>
      <div id="rooms-list" className="rooms-grid" ref={listRef}>
        {rooms.map((room) => (
          <div className="room-card" key={room.id}>
            <img
              src={room.thumbnailUrl || ROOM_PLACEHOLDER}
              onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = ROOM_PLACEHOLDER; }}
              className="room-thumb"
              alt={`Imagem do quarto ${room.name}`}
            />
            <div className="room-info">
              <strong>{room.name}</strong>
              <span>{room.description || ''}</span>
              <small><strong>Data de criação:</strong> {room.creationTime ? new Date(room.creationTime).toLocaleDateString('pt-BR') : ''}</small>
              <span className="room-rating" data-bs-toggle="tooltip" data-bs-title="Pontuação do quarto">{room.rating}</span>
              <div className="room-tags">
                {(room.tags || []).map((tag, index) => <span className="room-tag" key={`${tag}-${index}`}>{tag}</span>)}
              </div>
              <a
                href={`https://www.habbo.com.br/room/${room.id}`}
                className="btn btn-icon"
                target="_blank"
                rel="noreferrer"
                data-bs-toggle="tooltip"
                data-bs-title="Ir para página do quarto"
                aria-label={`Abrir quarto ${room.name}`}
              >
                <img src={`assets/images/goTo.png`} alt="Abrir" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
