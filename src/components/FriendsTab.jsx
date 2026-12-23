import { useRef } from 'react';
import { useBootstrapTooltips } from '../hooks/useBootstrapTooltips.js';

export default function FriendsTab({ friends, onlyOnline, onToggleOnline, onSelectFriend }) {
  const listRef = useRef(null);
  useBootstrapTooltips(listRef, friends);

  return (
    <div className="secondaryBox tab-pane fade" id="tab-friends">
      <div className="tab-header">
        <h1 id="friendsTitle">Amigos ({friends.length}):</h1>
        <button
          id="toggleFriendsBtn"
          className={`btn btn-sm btn-outline-secondary${onlyOnline ? ' active' : ''}`}
          type="button"
          title={onlyOnline ? 'Todos amigos' : 'Somente online'}
          onClick={onToggleOnline}
        >
          <img src={`assets/images/friends.png`} alt="" title="Somente online" />
        </button>
      </div>
      <div id="friends-list" className="friends-grid" ref={listRef}>
        {friends.map((friend) => (
          <div
            className="friend-card"
            key={friend.uniqueId || friend.name}
            role="button"
            tabIndex={0}
            onClick={() => onSelectFriend(friend.name)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') onSelectFriend(friend.name);
            }}
            data-bs-toggle="tooltip"
            data-bs-html="true"
            data-bs-title={`Deseja pesquisar <strong>${friend.name}</strong>?`}
          >
            <img
              className="char"
              src={`https://www.habbo.com.br/habbo-imaging/avatarimage?direction=2&head_direction=3&action=wav&gesture=sml&size=m&user=${friend.name}`}
              alt={`Avatar de ${friend.name}`}
            />
            <div>
              <strong>{friend.name}</strong><br />
              <small>{friend.online ? '🟢 Online' : '🔴 Offline'}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
