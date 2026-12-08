import { useEffect, useState } from "react";

export default function AchievementsModal({ achievementsInfo }) {
  const categories = achievementsInfo?.categories ?? [];

  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [selectedAchievementId, setSelectedAchievementId] = useState(null);
  const [showDescription, setShowDescription] = useState(false);

  // Seleciona a primeira categoria quando os dados chegam.
  useEffect(() => {
    if (!categories.length) return;

    if (!categories.some((category) => category.id === selectedCategoryId)) {
      setSelectedCategoryId(categories[0].id);
    }
  }, [categories, selectedCategoryId]);

  const selectedCategory = categories.find(
    (category) => category.id === selectedCategoryId,
  );

  const achievements = selectedCategory?.achievements ?? [];

  // Seleciona a primeira conquista da categoria atual.
  useEffect(() => {
    setSelectedAchievementId(achievements[0]?.id ?? null);
    setShowDescription(false);
  }, [selectedCategoryId]);

  const selectedAchievement = achievements.find(
    (achievement) => achievement.id === selectedAchievementId,
  );

  // Seleciona uma categoria.
  function handleCategorySelect(categoryId) {
    setSelectedCategoryId(categoryId);
  }

  // Seleciona uma conquista.
  function handleAchievementSelect(achievementId) {
    setSelectedAchievementId(achievementId);
    setShowDescription(false);
  }

  if (!achievementsInfo) return null;

  return (
    <div
      className="modal fade"
      id="achievementsModal"
      tabIndex="-1"
      aria-labelledby="achievementsModalTitle"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-xl">
        <div className="modal-content achievements-modal">
          {/* HEADER */}
          <div className="modal-header">
            <h5 className="modal-title" id="achievementsModalTitle">
              Conquistas
            </h5>

            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Fechar"
            />
          </div>

          {/* BODY */}
          <div className="modal-body">
            {/* PAINEL ESQUERDO */}
            <section className="achievements-categories">
              <div className="categories-grid">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    className={`category-card ${
                      selectedCategoryId === category.id ? "active" : ""
                    }`}
                    onClick={() => handleCategorySelect(category.id)}
                  >
                    <span className="category-name">{category.name}</span>

                    <img className="category-icon" src={category.icon} alt="" />

                    <span className="category-count">
                      {category.current}/{category.max}
                    </span>
                  </button>
                ))}
              </div>

              <div className="total-achievements">
                Níveis totais alcançados:{" "}
                <strong>{achievementsInfo.totalLevel}</strong>
              </div>
            </section>

            {/* PAINEL DIREITO */}
            <section className="achievements-details">
              {selectedCategory && (
                <>
                  {/* CABEÇALHO DA CATEGORIA */}
                  <div className="category-header">
                    <div>
                      <h3>{selectedCategory.name}</h3>

                      <span>{selectedCategory.current} níveis alcançados</span>
                    </div>

                    <img src={selectedCategory.icon} alt="" />
                  </div>

                  {/* CONQUISTA SELECIONADA */}
                  {selectedAchievement && (
                    <>
                      <div className="selected-achievement">
                        <img src={selectedAchievement.icon} alt="" />

                        <span>{selectedAchievement.name}</span>
                      </div>

                      {/* NÍVEL E BOTÃO DE DESCRIÇÃO */}
                      <div className="achievement-level">
                        <span>
                          Nível {selectedAchievement.level}/
                          {selectedAchievement.maxLevel}
                        </span>

                        <button
                          type="button"
                          className="description-toggle"
                          onClick={() =>
                            setShowDescription((previous) => !previous)
                          }
                          aria-expanded={showDescription}
                          aria-label={
                            showDescription
                              ? "Ocultar descrição"
                              : "Mostrar descrição"
                          }
                        >
                          <i
                            className={`bi ${
                              showDescription
                                ? "bi-chevron-up"
                                : "bi-chevron-down"
                            }`}
                          />
                        </button>
                      </div>

                      {/* DESCRIÇÃO E PROGRESSO */}
                      {showDescription && (
                        <div className="achievement-description">
                          <p>{selectedAchievement.description}</p>

                          {selectedAchievement.state !== "archieved" && (
                            <div className="progress">
                              <div
                                className="progress-bar bg-success"
                                role="progressbar"
                                style={{
                                  width: `${
                                    selectedAchievement.progress ?? 0
                                  }%`,
                                }}
                                aria-valuenow={
                                  selectedAchievement.progress ?? 0
                                }
                                aria-valuemin="0"
                                aria-valuemax="100"
                              >
                                {selectedAchievement.progress ?? 0}%
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  )}

                  {/* LISTA DE CONQUISTAS */}
                  <div className="achievements-list">
                    {achievements.map((achievement) => (
                      <button
                        key={achievement.id}
                        type="button"
                        className={`
                          achievement-card
                          ${achievement.state}
                          ${
                            selectedAchievementId === achievement.id
                              ? "active"
                              : ""
                          }
                        `}
                        onClick={() => handleAchievementSelect(achievement.id)}
                        title={achievement.name}
                      >
                        <img src={achievement.icon} alt={achievement.name} />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}