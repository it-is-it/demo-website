export default function FeePage() {
  return (
    <main>
      <section
        style={{
          color: "#222",
          padding: "48px 16px",
          textAlign: "center",
        }}
      >
        <h1 style={{ margin: 0, fontSize: 36, letterSpacing: 0.5 }}>
          Fee Structure
        </h1>
      </section>

      <section
        className="container"
        style={{ padding: "32px 20px", maxWidth: 1000, margin: "0 auto" }}
      >
        <p style={{ color: "#666" }}>
          The treatment charges per month are as follows:
        </p>
        <ul style={{ lineHeight: 1.8, paddingLeft: 20 }}>
          <li>
            Rs. 18,000 per month basic program fee. Registration fee Rs. 1,000
            (one-time). Medicine is not included.
          </li>
          <li>Doctor/Consultation charges when required.</li>
          <li>Laboratory/Investigations (when advised).</li>
          <li>Visitors are not permitted inside the ward area.</li>
          <li>
            Rs. 10,000 one-time pocket/expenses (fee is non-refundable) kept as
            an account/kitty for personal expenses such as toiletries, laundry,
            saloon, fruits, juices, biscuits, etc.
          </li>
        </ul>
        <p style={{ marginTop: 16 }}>
          This includes fee for program activities also.
        </p>
        <p style={{ fontSize: 14, color: "#777", marginTop: 8 }}>
          Taxes as applicable.
        </p>

        <div
          style={{
            marginTop: 32,
            padding: 16,
            border: "1px solid #eee",
            borderRadius: 8,
            background: "#fafafa",
          }}
        >
          <h3 style={{ marginTop: 0 }}>Notes</h3>
          <ul style={{ paddingLeft: 20, lineHeight: 1.7 }}>
            <li>Kindly bring valid ID proof for the patient and guardian.</li>
            <li>All dues are payable in advance at the time of admission.</li>
            <li>
              For any queries related to fees, please contact our reception.
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
