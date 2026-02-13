function TeamCard({ team }) {
  return (
    <div className="card">
      <img
        src={team.logo}
        alt={team.game}
        style={{
          width: "80px",
          height: "80px",
          objectFit: "contain",
          marginBottom: "16px"
        }}
      />

      <h3>{team.game}</h3>
      <p><strong>{team.name}</strong></p>
      <p>Region: {team.region}</p>
    </div>
  );
}

export default TeamCard;
