import { teams } from "../data/teams";
import TeamCard from "../components/TeamCard";

function Teams() {
  return (
    <section className="page">
      <h1>Our Teams</h1>
      <p>Professional rosters competing across multiple esports titles.</p>

      <div className="card-container">
        {teams.map((team, index) => (
          <TeamCard key={index} team={team} />
        ))}
      </div>
    </section>
  );
}

export default Teams;
