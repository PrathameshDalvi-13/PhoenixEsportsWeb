function PlayerModal({ player, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <img src={player.photo} alt={player.ign} />

        <h2 style={{ color: "#60a5fa" }}>{player.ign}</h2>
        <p><strong>Name:</strong> {player.realName}</p>
        <p><strong>Game:</strong> {player.game}</p>
        <p><strong>Role:</strong> {player.role}</p>
        <p><strong>Country:</strong> {player.country}</p>

        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

export default PlayerModal;
