export default function LevelModal({ levelInfo }) {
  return (
    <div className="modal fade" id="levelModal" tabIndex="-1" aria-labelledby="levelModalTitle" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content level-modal">
          <div className="modal-header">
            <h5 className="modal-title" id="levelModalTitle">Info de nível</h5>
            <div className="modal-actions">
              <button
                className="help-btn"
                type="button"
                data-bs-toggle="popover"
                data-bs-trigger="hover focus"
                data-bs-content={'<strong>Aviso</strong> <br><strong>Conquistas:</strong> soma dos níveis (aproximado) <br><strong>Emblemas:</strong> quantidade total<br><strong>Atividade + Mobi:</strong> divisão do restante<br><br>Tudo é baseado na <b>Pontuação total</b> fornecido pelo Habbo.'}
                aria-label="Ajuda sobre os cálculos de nível"
              >
                <i className="bi bi-question-circle" />
              </button>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Fechar" />
            </div>
          </div>

          <div className="modal-body">
            <div className="level-row"><span>Conquistas</span><b id="lvl-achievements">{levelInfo.achievementsPoints}</b></div>
            <div className="level-row"><span>Emblemas</span><b id="lvl-badges">{levelInfo.badgesCount}</b></div>
            <div className="level-row"><span>Atividade em Quartos</span><b id="lvl-rooms">{levelInfo.roomsPoints}</b></div>
            <div className="level-row"><span>Mobi</span><b id="lvl-mobi">{levelInfo.mobiPoints}</b></div>
            <div className="level-row total"><span>Pontuação total do avatar</span><b id="lvl-total">{levelInfo.totalExperience}</b></div>
            <div className="progress mt-3" style={{ height: 22 }}>
              <div
                id="lvl-progress"
                className="progress-bar bg-success"
                role="progressbar"
                style={{ width: `${levelInfo.currentLevelCompletePercent}%` }}
                aria-valuenow={levelInfo.currentLevelCompletePercent}
                aria-valuemin="0"
                aria-valuemax="100"
              >
                {levelInfo.currentLevelCompletePercent}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}