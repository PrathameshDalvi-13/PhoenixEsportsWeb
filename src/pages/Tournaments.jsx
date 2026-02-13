import { tournaments } from "../data/tournaments";

function Tournaments() {
  return (
    <section className="page">
      <h1>Tournaments</h1>
      <p>Major tournaments Phoenix Esports has participated in.</p>

      <div className="card-container">
        {tournaments.map((tournament, index) => (
          <div className="card" key={index}>
            <h3>{tournament.name}</h3>

            <p><strong>Game:</strong> {tournament.game}</p>
            <p><strong>Location:</strong> {tournament.location}</p>
            <p><strong>Date:</strong> {tournament.date}</p>

            <span
              style={{
                display: "inline-block",
                marginTop: "12px",
                padding: "6px 14px",
                borderRadius: "20px",
                fontSize: "13px",
                fontWeight: "600",
                background:
                  tournament.status === "Upcoming"
                    ? "rgba(37, 99, 235, 0.2)"
                    : "rgba(16, 185, 129, 0.2)",
                color:
                  tournament.status === "Upcoming"
                    ? "#60a5fa"
                    : "#34d399"
              }}
            >
              {tournament.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Tournaments;
