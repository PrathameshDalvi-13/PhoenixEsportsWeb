function Home() {
  return (
    <section className="page">
      <div style={{ maxWidth: "700px" }}>
        <h1>
          Phoenix <span style={{ color: "#38bdf8" }}>Esports</span>
        </h1>
        <p>
          A professional esports organization competing at the highest
          level across Valorant, CS2, and Dota 2.  
          Built on skill, strategy, and passion.
        </p>

        <button
  style={{
    marginTop: "32px",
    padding: "14px 32px",
    background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    cursor: "pointer",
    fontWeight: "600",
    boxShadow: "0 8px 25px rgba(37, 99, 235, 0.4)"
  }}
>
  Explore Teams
</button>

      </div>
    </section>
  );
}

export default Home;
