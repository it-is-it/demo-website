export default function ContactPage() {
  function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("name");
    const email = form.get("email");
    const subject = form.get("subject");
    const message = form.get("message");
    const body = encodeURIComponent(`From: ${name} <${email}>\n\n${message}`);
    window.location.href = `mailto:krishnagarg2@gmail.com?subject=${encodeURIComponent(
      subject || "Website enquiry"
    )}&body=${body}`;
  }

  return (
    <main>
      <section style={{ padding: "32px 20px" }}>
        <h1 style={{ margin: 0, fontSize: 28 }}>Contact Us</h1>
        <p style={{ color: "#777", marginTop: 6 }}>Home / Contact Us</p>
      </section>

      <section
        className="container"
        style={{
          padding: "8px 20px 48px",
          maxWidth: 1100,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 0.6fr",
          gap: 32,
        }}
      >
        <div>
          <h3 style={{ marginTop: 0 }}>Send us Message</h3>
          <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
              }}
            >
              <div>
                <label
                  style={{ display: "block", fontSize: 14, marginBottom: 6 }}
                >
                  Name*
                </label>
                <input
                  name="name"
                  required
                  style={{
                    width: "100%",
                    padding: 10,
                    border: "1px solid #ddd",
                    borderRadius: 4,
                  }}
                />
              </div>
              <div>
                <label
                  style={{ display: "block", fontSize: 14, marginBottom: 6 }}
                >
                  Email*
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  style={{
                    width: "100%",
                    padding: 10,
                    border: "1px solid #ddd",
                    borderRadius: 4,
                  }}
                />
              </div>
            </div>
            <div>
              <label
                style={{ display: "block", fontSize: 14, marginBottom: 6 }}
              >
                Subject
              </label>
              <input
                name="subject"
                style={{
                  width: "100%",
                  padding: 10,
                  border: "1px solid #ddd",
                  borderRadius: 4,
                }}
              />
            </div>
            <div>
              <label
                style={{ display: "block", fontSize: 14, marginBottom: 6 }}
              >
                Message
              </label>
              <textarea
                name="message"
                rows={5}
                style={{
                  width: "100%",
                  padding: 10,
                  border: "1px solid #ddd",
                  borderRadius: 4,
                }}
              />
            </div>
            <button
              type="submit"
              style={{
                background: "#e06a2d",
                color: "#fff",
                border: 0,
                padding: "10px 16px",
                borderRadius: 4,
                width: 90,
              }}
            >
              Submit
            </button>
          </form>
        </div>

        <aside>
          <h3 style={{ marginTop: 0 }}>Get in touch</h3>
          <div style={{ color: "#666", lineHeight: 1.9 }}>
            <div>
              <strong>Address:</strong> Janapath Tole, Birtamode, Nepal
            </div>
            <div>
              <strong>E-Mail:</strong> krishnagarg2@gmail.com
            </div>
            <div>
              <strong>Tel:</strong> 021-475089
            </div>
            <div>
              <strong>Fax:</strong> 021-476089
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
