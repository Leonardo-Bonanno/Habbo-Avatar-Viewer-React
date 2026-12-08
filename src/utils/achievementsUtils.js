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
    const stateGroup = achievementsInfo?.[state] ?? {};

    if (state === "enabled") {

      Object.entries(stateGroup).forEach(([category, items]) => {
        if (!Array.isArray(items)) return;

        if (!grouped[category]) {
          grouped[category] = [];
        }

        grouped[category].push(
          ...items.map(item => ({
            ...item,
            state
          }))
        );
      });

    } else {
      if (!Array.isArray(stateGroup)) return;

      grouped[state] = stateGroup.map(item => ({
        ...item,
        state
      }));
    }
  });

  return Object.entries(grouped).map(([category, items]) => {

    const achieved = items.filter(
      item => item.state === "archived"
    );

    return {
      id: category,
      name: CATEGORY_NAMES[category] ?? category,
      current: achieved.length,
      max: items.length,
      achievements: items
    };
  });
}
