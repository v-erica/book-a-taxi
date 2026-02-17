import NavBar from "../components/NavBar";

export default function AboutPage() {
  return (
    <>
      <NavBar />
      <main id="main-content">
        <h2>About Us</h2>
        <img
          className="page-image"
          src="https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg?auto=compress&cs=tinysrgb&w=1400"
          alt="A team of transportation professionals smiling together"
        />
        <p>We are a local taxi service focused on reliable rides, fair pricing, and friendly drivers.</p>
      </main>
    </>
  );
}
