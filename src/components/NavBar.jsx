export default function NavBar() {
  return (
    <header>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <h1>Book a Taxi</h1>
      <nav aria-label="Primary">
        <a href="#/">Home</a>
        <a href="#/about">About Us</a>
        <a href="#/services">Services</a>
        <a href="#/book">Book a Ride</a>
        <a href="#/contact">Contact</a>
      </nav>
    </header>
  );
}
