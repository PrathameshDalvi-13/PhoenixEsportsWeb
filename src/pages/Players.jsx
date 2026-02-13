import { useState } from "react";
import { players } from "../data/players";
import PlayerCard from "../components/PlayerCard";
import PlayerModal from "../components/PlayerModal";

function Players() {
  const [selectedGame, setSelectedGame] = useState("All");
  const [activePlayer, setActivePlayer] = useState(null);

  const filteredPlayers =
    selectedGame === "All"
      ? players
      : players.filter(p => p.game === selectedGame);

  return (
    <section className="page">
      <h1>Our Players</h1>
      <p>Click on a player to view full profile.</p>

      <select
        value={selectedGame}
        onChange={(e) => setSelectedGame(e.target.value)}
        style={{
          marginTop: "20px",
          padding: "10px",
          background: "#081a3a",
          color: "white",
          border: "1px solid #2563eb",
          borderRadius: "8px"
        }}
      >
        <option value="All">All Games</option>
        <option value="Valorant">Valorant</option>
        <option value="CS2">CS2</option>
        <option value="Dota 2">Dota 2</option>
      </select>

      <div className="card-container">
        {filteredPlayers.map((player, index) => (
          <PlayerCard
            key={index}
            player={player}
            onClick={() => setActivePlayer(player)}
          />
        ))}
      </div>

      {activePlayer && (
        <PlayerModal
          player={activePlayer}
          onClose={() => setActivePlayer(null)}
        />
      )}
    </section>
  );
}

export default Players;
