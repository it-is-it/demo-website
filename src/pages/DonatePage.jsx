export default function DonatePage() {
  return (
    <main>
      <section style={{ padding: "24px 20px" }}>
        <p style={{ color: "#777", margin: 0 }}>Home / Donate us</p>
        <h1 style={{ margin: "6px 0 16px", fontWeight: 500 }}>
          We need you, <strong>Help Us Around</strong>
        </h1>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <img
            alt="Helping hands"
            src="https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?q=80&w=1600&auto=format&fit=crop"
            style={{
              width: "100%",
              height: "auto",
              borderRadius: 6,
              display: "block",
            }}
          />
        </div>
      </section>

      <section
        className="container"
        style={{ padding: "8px 20px 48px", maxWidth: 900, margin: "0 auto" }}
      >
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <img
            alt="Google Drive"
            src="https://www.gstatic.com/images/branding/product/2x/drive_2020q4_48dp.png"
            style={{
              height: 32,
              width: 32,
              verticalAlign: "middle",
              marginRight: 8,
            }}
          />
          <span style={{ verticalAlign: "middle", color: "#666" }}>
            Google Drive
          </span>
        </div>

        <p style={{ textAlign: "center", color: "#444", lineHeight: 1.8 }}>
          तपाईंले चाहनुभएको सहयोगको प्रमाण/रसीद यहाँ अपलोड गर्न सक्नुहुन्छ।{" "}
          <br />
          लगइन नगरी पनि लिंक, ट्रान्जेक्सन नम्बर र विवरण–डिटेल्स पठाउनुहोस्।
        </p>

        <div
          style={{
            border: "1px solid #e6eef6",
            background: "#f5f9ff",
            padding: 16,
            borderRadius: 6,
            maxWidth: 700,
            margin: "16px auto",
            color: "#3a4a5e",
          }}
        >
          <p style={{ marginTop: 0 }}>
            Google Drive को साझा फोल्डरमा अपलोड गर्दा कृपया व्यक्तिगत/संवेदनशील
            जानकारीहरु नहाल्नु होला।
          </p>
          <p style={{ marginBottom: 0 }}>
            अधिक जानकारीका लागि सम्पर्क:{" "}
            <a href="mailto:krishnagarg2@gmail.com">krishnagarg2@gmail.com</a>
          </p>
        </div>

        <div style={{ textAlign: "center", marginTop: 24 }}>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.open("https://drive.google.com", "_blank");
            }}
            style={{
              background: "#1a73e8",
              color: "#fff",
              textDecoration: "none",
              padding: "10px 16px",
              borderRadius: 4,
              display: "inline-block",
            }}
          >
            Open Drive Folder
          </a>
        </div>
      </section>
    </main>
  );
}
