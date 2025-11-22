export default function DurationPage() {
  return (
    <main>
      <section
        style={{
          color: "#222",
          padding: "48px 16px",
          textAlign: "center",
        }}
      >
        <h1 style={{ margin: 0, fontSize: 32, letterSpacing: 0.5 }}>
          Time Required
        </h1>
      </section>

      <section
        className="container"
        style={{ padding: "32px 20px", maxWidth: 900, margin: "0 auto" }}
      >
        <p style={{ color: "#444", lineHeight: 1.8, textAlign: "center" }}>
          Minimum period required for treatment is{" "}
          <strong>90 to 120 days</strong> and may be extended if required (for
          example in strong denial, dual diagnosis, or any psychiatric issues).
        </p>
      </section>
    </main>
  );
}
