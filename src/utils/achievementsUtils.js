const CATEGORY_NAMES = {
  identity: "Seu Habbo",
  social: "Faça amigos",
  explore: "Explore o Hotel",
  room_builder: "Decoração",
  pets: "Mascotes",
  games: "Jogos",
  archived: "Arquivadas",
  disabled: "Desabilitadas",
  crafting: "Criações",
  collectibles: "Colecionáveis",
  crackables: "Transformáveis"
};

export function buildAchievementCategories(achievementsInfo) {
  const grouped = {};

  const states = ["enabled", "archived", "disabled"];

  states.forEach(state => {
    const stateGroup = achievementsInfo?.achievements?.[state] ?? {};

    if (state === "enabled") {

      Object.entries(stateGroup).forEach(([category, data]) => {
        const items = data?.achievements ?? [];

        grouped[category] = {
          achievements: items.map(item => ({
            ...item,
            state
          })),
          current: data?.currentLevels ?? 0,
          max: data?.maxLevels ?? 0
        };
      });

    } else {
      if (!Array.isArray(stateGroup)) return;

      grouped[state] = {
        achievements: stateGroup.map(item => ({
          ...item,
          state
        })),
        current: state === "archived" ? stateGroup.length : 0,
        max: stateGroup.length
      };
    }
  });

  return {
    levels: achievementsInfo?.levels ?? 0,

    categories: Object.entries(grouped).map(([category, data]) => ({
      id: category,
      name: CATEGORY_NAMES[category] ?? category,
      current: data.current,
      max: data.max,
      achievements: data.achievements
    }))
  };
}