import "./HomeSections.css";
import { useMemo, useState } from "react";

const cardImgs = [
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

export default function HomeSections({
  videoUrl = "https://youtu.be/qrQVdhSE-Vc",
}) {
  const embed = videoUrl
    .replace("youtu.be/", "www.youtube.com/embed/")
    .replace("watch?v=", "embed/");
  const [slide, setSlide] = useState(0);
  const slides = useMemo(() => {
    const chunks = [];
    for (let i = 0; i < cardImgs.length; i += 3)
      chunks.push(cardImgs.slice(i, i + 3));
    return chunks;
  }, []);
  const current = slides[slide] ?? [];

  return (
    <div className="home-sections">
      <section className="container section">
        <h3 className="section-title">
          Dedicated Team Of Counsellor, Psychologist, Psychiatrist & Other Team
          Of Doctors
        </h3>
        <div className="cards-wrap">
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
                    <img src={src} alt={`highlight ${idx + 1}`} />
                    <span className="badge">View</span>
                  </div>
                  <figcaption>
                    <p>
                      {[
                        "Standard medical tests are done to ensure the candidate is mentally and physically fit.",
                        "Psychiatrist assessments are done to gather the information about the candidate.",
                        "Psychological evaluation is done under timely basis to ensure the candidate is in right direction.",
                      ][i] ||
                        "Short description for this highlight item goes here."}
                    </p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
          {slides.length > 1 && (
            <div className="dots">
              {slides.map((_, i) => (
                <button
                  key={i}
                  className={"dot" + (i === slide ? " active" : "")}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setSlide(i)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section alt">
        <div className="container cols">
          <div className="left">
            <h3 className="section-title">Recovering Activities</h3>
            <ul className="bullets">
              <li>
                <span className="icon">1</span> Yoga & Meditation
              </li>
              <li>
                <span className="icon">2</span> Recreational & Indoor/Outdoor
                Therapy
              </li>
              <li>
                <span className="icon">3</span> Well Equipped Library
              </li>
            </ul>
          </div>
          <div className="right video">
            <div className="video-frame">
              <iframe
                title="Recovery Video"
                src={embed}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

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
