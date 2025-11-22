import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="copy">
          <h1 className="overcome">OVERCOME</h1>
          <div className="label">
            <span className="label-accent" />
            <span className="label-text">
              drug abuse, alcoholism, or smoking habit
            </span>
          </div>
          <p className="sub">with the help of our</p>
          <h2 className="programs">TOP TREATMENT PROGRAMS</h2>
        </div>
        <div className="art" aria-hidden="true">
          {/* You can replace the URL below with a local asset if you have one */}
          <img
            src="https://images.unsplash.com/photo-1587019158091-1a9bf9b0b1f6?q=80&w=1400&auto=format&fit=crop"
            alt="medication scattered"
          />
        </div>
      </div>
    </section>
  );
}
