export function timeSince(dateValue) {
  const difference = Date.now() - new Date(dateValue).getTime();
  const hours = Math.floor(difference / (1000 * 60 * 60));

  if (hours < 1) {
    return "menos de 1 hora atrás";
  }

  if (hours < 24) {
    return `${hours} hora${hours !== 1 ? "s" : ""} atrás`;
  }

  const days = Math.floor(hours / 24);
  return `${days} dia${days !== 1 ? "s" : ""} atrás`;
}

export function calculateLevelInfo(
  totalExperience = 0,
  currentLevelCompletePercent = 0,
  achievements = 0,
  badges = 0,
) {
  totalExperience = Number(totalExperience) || 0;
  currentLevelCompletePercent = Number(currentLevelCompletePercent) || 0;

  const achievementsPoints = achievements;
  const badgesCount = badges;

  let remaining = totalExperience - (achievementsPoints + badgesCount);
  if (remaining < 0) remaining = 0;

  const roomsPoints = Math.floor(remaining / 20);
  const mobiPoints = remaining - roomsPoints;

  return {
    achievementsPoints,
    badgesCount,
    roomsPoints,
    mobiPoints,
    totalExperience,
    currentLevelCompletePercent:
      totalExperience > 4000 ? 100 : currentLevelCompletePercent,
  };
}

export function badgeTooltipContent(badge, includeDetectedDate = false) {
  const dateLine =
    includeDetectedDate && badge.detectedAt
      ? `<br>${new Date(badge.detectedAt).toLocaleDateString("pt-BR")}`
      : "";

  return `<strong>${badge.name}</strong><br>Código: ${badge.code}<br>${badge.description || ""}${dateLine}`;
}
