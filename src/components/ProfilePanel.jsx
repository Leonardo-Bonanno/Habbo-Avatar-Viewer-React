import { useRef } from "react";
import NavigationTabs from "./NavigationTabs.jsx";
import { useBootstrapTooltips } from "../hooks/useBootstrapTooltips.js";
import { timeSince, badgeTooltipContent } from "../utils/profileUtils.js";

const AVATAR_PLACEHOLDER = `${import.meta.env.BASE_URL}assets/images/avatarPlaceholder.png`;

export default function ProfilePanel({
  profile,
  visibleProfile,
  selectedBadges,
  onShowLevel,
}) {
  const badgesRef = useRef(null);
  useBootstrapTooltips(badgesRef, selectedBadges);

  const equippedBadges = Array.from(
    { length: 5 },
    (_, index) => selectedBadges?.[index] ?? null,
  );
  const avatarSource = profile?.figureString
    ? `https://www.habbo.com.br/habbo-imaging/avatarimage?figure=${profile.figureString}&size=l`
    : AVATAR_PLACEHOLDER;

  return (
    <div className="box">
      <div className="container">
        <div className="main-infos">
          <div className="photo">
            <img src={avatarSource} id="char-img" alt="Avatar Habbo" />
          </div>

          <div className="motto">
            <h2 id="nickname">{profile?.name || ""}</h2>
            <p id="motto-text">{profile?.motto || ""}</p>
          </div>

          <div className="infos">
            <p id="create-data">
              {visibleProfile?.profileVisible && visibleProfile.memberSince ? (
                <>
                  📅 <strong>Criação:</strong>{" "}
                  {new Date(visibleProfile.memberSince).toLocaleDateString(
                    "pt-BR",
                  )}
                </>
              ) : (
                ""
              )}
            </p>
            <p id="last-seen">
              {visibleProfile?.profileVisible ? (
                <>
                  🕒 <strong>Último login:</strong>{" "}
                  {timeSince(visibleProfile.lastAccessTime)}
                </>
              ) : (
                ""
              )}
            </p>
            <p id="level">
              {visibleProfile?.profileVisible ? (
                <>
                  ⭐ <strong>Nível:</strong> {visibleProfile.currentLevel}
                </>
              ) : (
                ""
              )}
            </p>
            <p className="online" id="online">
              {visibleProfile?.profileVisible
                ? visibleProfile.online
                  ? "🟢 Online"
                  : "🔴 Offline"
                : ""}
            </p>
          </div>
        </div>

        <div className="extra-infos">
          <div className="equiped-badges" id="equiped-badges" ref={badgesRef}>
            {equippedBadges.map((badge, index) => (
              <div
                className="badge-slot"
                key={badge ? `${badge.code}-${index}` : `empty-slot-${index}`}
                data-bs-toggle={badge ? "tooltip" : undefined}
                data-bs-html={badge ? "true" : undefined}
                data-bs-title={badge ? badgeTooltipContent(badge) : undefined}
              >
                {badge && (
                  <img
                    src={`https://images.habbo.com/c_images/album1584/${badge.code}.png`}
                    alt={badge.name || badge.code}
                  />
                )}
              </div>
            ))}
          </div>
          <NavigationTabs onShowLevel={onShowLevel} />
        </div>
      </div>
    </div>
  );
}