export default function BannedItemsPage() {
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
          Banned Items
        </h1>
      </section>

      <section
        className="container"
        style={{ padding: "32px 20px", maxWidth: 900, margin: "0 auto" }}
      >
        <ul style={{ lineHeight: 1.9, paddingLeft: 20 }}>
          <li>Cell phones</li>
          <li>Laptops</li>
          <li>Perfumes</li>
          <li>After-shave lotions</li>
          <li>Cameras</li>
          <li>Knives</li>
          <li>Scissors</li>
          <li>Video games</li>
          <li>
            Valuable items or any other precious material (to reduce loss,
            theft, or disputes)
          </li>
          <li>
            Medications without a prescription or any practice of mixed
            medications is not accepted by our team/doctors for client safety.
          </li>
        </ul>
      </section>
    </main>
  );
}
