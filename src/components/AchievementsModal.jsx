import { useEffect, useState } from "react";

export default function AchievementsModal({ categories = [], levels = 0 }) {
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [selectedAchievementId, setSelectedAchievementId] = useState(null);
  const [showDescription, setShowDescription] = useState(false);

  // Seleciona a primeira categoria disponível
  useEffect(() => {
    if (!categories.length) {
      setSelectedCategoryId(null);
      return;
    }

    if (!categories.some((category) => category.id === selectedCategoryId)) {
      setSelectedCategoryId(categories[0].id);
    }
  }, [categories, selectedCategoryId]);

  const selectedCategory = categories.find(
    (category) => category.id === selectedCategoryId,
  );

  const achievements = selectedCategory?.achievements ?? [];

  // Seleciona a primeira conquista da categoria
  useEffect(() => {
    setSelectedAchievementId(achievements[0]?.id ?? null);
    setShowDescription(false);
  }, [selectedCategoryId]);

  const selectedAchievement = achievements.find(
    (achievement) => achievement.id === selectedAchievementId,
  );

  // Dados de progresso da conquista
  const currentLevel = selectedAchievement?.userProgress?.currentLevel ?? 0;
  const currentScore = selectedAchievement?.userProgress?.currentScore ?? 0;
  const maxLevel = selectedAchievement?.levels ?? 0;
  const nextLevelScore = selectedAchievement?.nextLevelScore;

  const progress = nextLevelScore
    ? Math.min((currentScore / nextLevelScore) * 100, 100)
    : 100;

  function handleCategorySelect(categoryId) {
    setSelectedCategoryId(categoryId);
  }

  function handleAchievementSelect(achievementId) {
    setSelectedAchievementId(achievementId);
    setShowDescription(false);
  }

  if (!categories.length) return null;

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

                    <img
                      className="category-icon"
                      src={`assets/images/${category.id}.png`}
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = "assets/images/box.png";
                      }}
                      alt=""
                    />

                    <span className="category-count">
                      {category.current}/{category.max}
                    </span>
                  </button>
                ))}
              </div>

              <div className="total-achievements">
                Níveis totais alcançados: <strong>{levels}</strong>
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

                    <img
                      src={`assets/images/${selectedCategory.id}.png`}
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = "assets/images/box.png";
                      }}
                      alt=""
                    />
                  </div>

                  {/* CONQUISTA SELECIONADA */}
                  {selectedAchievement && (
                    <>
                      <div className="selected-achievement">
                        <img
                          src={
                            `https://images.habbo.com/c_images/album1584/ACH_${selectedAchievement.name}${selectedAchievement.userProgress.currentLevel || 1}.png` ||
                            "assets/images/box.png"
                          }
                          style={{
                            filter:
                              selectedAchievement.userProgress.currentLevel ===
                              0
                                ? "grayscale(100%)"
                                : "none",
                          }}
                          alt=""
                        />

                        <span>{selectedAchievement.name}</span>
                      </div>

                      {/* NÍVEL E BOTÃO DE DESCRIÇÃO */}
                      <div className="achievement-level">
                        <span>
                          Nível {currentLevel}/{maxLevel}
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
                          <p>
                            {selectedAchievement.description ||
                              "Descrição indisponível."}
                          </p>

                          {selectedAchievement.state?.toLowerCase() !==
                            "archived" &&
                            selectedAchievement.state?.toLowerCase() !==
                              "disabled" && (
                              <div className="progress position-relative">
                                <div
                                  className="progress-bar bg-success"
                                  role="progressbar"
                                  style={{ width: `${progress}%` }}
                                  aria-valuenow={progress}
                                  aria-valuemin="0"
                                  aria-valuemax="100"
                                />

                                <span className="progress-label">
                                  {selectedAchievement.userProgress
                                    .currentLevel === selectedAchievement.levels
                                    ? `${selectedAchievement.userProgress.currentScore}/${selectedAchievement.userProgress.currentScore}`
                                    : `${selectedAchievement.userProgress.currentScore}/${selectedAchievement.nextLevelScore}`}
                                </span>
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
                          ${achievement.state?.toLowerCase()}
                          ${
                            selectedAchievementId === achievement.id
                              ? "active"
                              : ""
                          }
                        `}
                        onClick={() => handleAchievementSelect(achievement.id)}
                        title={achievement.name}
                      >
                        <img
                          src={`https://images.habbo.com/c_images/album1584/ACH_${achievement.name}${achievement.userProgress.currentLevel || 1}.png`}
                          alt={achievement.name}
                          style={{
                            filter:
                              achievement.userProgress.currentLevel === 0
                                ? "grayscale(100%)"
                                : "none",
                          }}
                        />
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
