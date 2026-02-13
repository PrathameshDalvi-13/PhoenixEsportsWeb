function PlayerCard({ player, onClick }) {
  return (
    <div className="card" onClick={onClick}>
      <img
        src={player.photo}
        alt={player.ign}
        style={{
          width: "100%",
          height: "220px",
          objectFit: "cover",
          borderRadius: "12px",
          marginBottom: "16px"
        }}
      />

      <h3>{player.ign}</h3>
      <p><strong>{player.realName}</strong></p>
      <p>{player.game} • {player.role}</p>
      <p>{player.country}</p>
    </div>
  );
}

export default PlayerCard;
    