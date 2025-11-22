import Hero from "../components/Hero";
import About from "../components/About";

export default function AboutPage() {
  return (
    <>
      <Hero />
      <main className="container" style={{ padding: "32px 20px" }}>
        <About />
      </main>
    </>
  );
}
