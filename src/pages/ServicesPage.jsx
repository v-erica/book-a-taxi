import NavBar from "../components/NavBar";

export default function ServicesPage() {
  return (
    <>
      <NavBar />
      <main id="main-content">
        <h2>Services</h2>
        <img
          className="page-image"
          src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1400&q=80"
          alt="New York skyline and city blocks"
        />
        <ul>
          <li>24/7 Taxi Booking</li>
          <li>Airport Pickup and Drop-off</li>
          <li>Corporate and Event Transportation</li>
          <li>Scheduled Rides</li>
        </ul>
        <p>
          <a className="cta-link" href="#/book">
            Continue to booking form
          </a>
        </p>
      </main>
    </>
  );
}
