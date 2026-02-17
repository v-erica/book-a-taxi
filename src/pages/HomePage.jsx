import NavBar from "../components/NavBar";

export default function HomePage() {
  return (
    <>
      <NavBar />
      <main id="main-content">
        <h2>Fast, Safe, and Easy Taxi Booking</h2>
        <img
          className="page-image"
          src="https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=1400&q=80"
          alt="Yellow NYC taxi driving through Manhattan at night"
        />
        <p>Book a ride in minutes for airport trips, city travel, or daily commutes.</p>
        <p>
          <a className="cta-link" href="#/book">
            Book your ride now
          </a>
        </p>
      </main>
    </>
  );
}
