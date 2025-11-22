import "./HomeSections.css";
import { useMemo, useState } from "react";

const teamImgs = [
  "https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551836022-4c4c79ecdebd?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop",
];

const progImgs = [
  "https://images.unsplash.com/photo-1523246191561-8b2820d36e86?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1510022079733-8b58aca7f67b?q=80&w=1200&auto=format&fit=crop",
];

export default function TreatmentSections() {
  const [slide, setSlide] = useState(0);
  const slides = useMemo(() => {
    const chunks = [];
    for (let i = 0; i < teamImgs.length; i += 3)
      chunks.push(teamImgs.slice(i, i + 3));
    return chunks;
  }, []);
  const current = slides[slide] ?? [];

  return (
    <div className="home-sections">
      {/* Dedicated Team slider */}
      <section className="container section">
        <h3 className="section-title">
          Dedicated Team Of Counsellor, Psychologist, Psychiatrist & Other Team
          Of Doctors
        </h3>
        <div className="cards">
          {current.map((src, i) => {
            const idx = slide * 3 + i;
            return (
              <figure className="card" key={idx}>
                <h5 className="card-title">
                  {[
                    "Standard Medical Test",
                    "Psychiatrist Assessments",
                    "Psychological Evaluation",
                  ][i] || `Feature ${idx + 1}`}
                </h5>
                <div className="thumb">
                  <img src={src} alt={`team ${idx + 1}`} />
                  <span className="badge">View</span>
                </div>
                <figcaption>
                  <p>
                    {[
                      "Standard medical tests are done to ensure the candidate is mentally and physically fit.",
                      "Psychiatrist assessments are done to gather the information about the candidate.",
                      "Psychological evaluation is done under timely basis to ensure the candidate is in right direction.",
                    ][i] || "Short description here."}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
        <div className="dots">
          {slides.map((_, i) => (
            <button
              key={i}
              className={"dot" + (i === slide ? " active" : "")}
              onClick={() => setSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Our Treatment text */}
      <section className="section alt">
        <div
          className="container"
          style={{ display: "block", textAlign: "center" }}
        >
          <h3 className="section-title" style={{ marginBottom: 12 }}>
            Our Treatment
          </h3>
          <p
            style={{
              maxWidth: 800,
              margin: "0 auto 12px",
              lineHeight: 1.6,
              color: "#444",
            }}
          >
            We follow evidence-based practices and a structured program with
            medical supervision, counseling, and life-skill development.
          </p>
          <ul
            style={{
              maxWidth: 720,
              margin: "0 auto",
              textAlign: "left",
              lineHeight: 1.7,
              color: "#444",
            }}
          >
            <li>Residential 12-step program</li>
            <li>Detox with medical oversight</li>
            <li>Individual and group counseling</li>
            <li>Family therapy and education</li>
            <li>Relapse prevention planning</li>
            <li>Aftercare and follow-ups</li>
          </ul>
        </div>
      </section>

      {/* Procedures cards */}
      <section className="container section">
        <div className="cols">
          <div>
            <h3 className="section-title">
              Our Treatment Procedures & Methods
            </h3>
            <div className="cards">
              {progImgs.map((src, i) => (
                <article className="card" key={i}>
                  <div className="thumb">
                    <img src={src} alt="program" />
                  </div>
                  <div className="meta">
                    <span className="badge">View</span>
                  </div>
                  <h4>Program {i + 1}</h4>
                  <p>Brief overview text for the program.</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
