# Book a Taxi

Book a Taxi is a single-page React application with hash-based navigation and a dedicated booking flow.

## Architectural Design

### 1. Application Shell

- `src/main.jsx` is the entry point that mounts the React app.
- `src/App.jsx` is the top-level shell and route coordinator.
- `src/components/NavBar.jsx` is a shared navigation component used across all pages.

### 2. Routing Strategy

This app uses lightweight hash routing instead of a routing library:

- `#/` -> Home
- `#/about` -> About Us
- `#/services` -> Services
- `#/book` -> Book a Ride
- `#/contact` -> Contact

`App.jsx` listens to `hashchange` events and conditionally renders page components based on `window.location.hash`.

### 3. Page Layer

Each page is isolated in `src/pages/`:

- `HomePage.jsx`
- `AboutPage.jsx`
- `ServicesPage.jsx`
- `BookRidePage.jsx`
- `ContactPage.jsx`

This keeps content concerns separate and allows each page to evolve independently without impacting the routing logic.

### 4. Booking Form Design

`BookRidePage.jsx` contains the full booking UX:

- Local form state (`useState`) for form inputs.
- Local error state for validation feedback.
- Local success state for booking confirmation.

Validation is handled in a dedicated `validate(form)` function and checks:

- Full name minimum length
- Valid phone length (digits only)
- Required pickup and drop-off locations
- Pickup and drop-off must not match
- Required pickup date and time

The form uses inline error messages and success confirmation for a smooth user experience.

### 5. Styling Architecture

The app uses two stylesheet layers:

- `src/index.css`: base reset and foundational layout defaults.
- `src/App.css`: full visual system/theme.

`App.css` applies a modern, editorial NYC portfolio-inspired visual style with:

- High-contrast dark palette
- Serif/sans typography pairing
- Sticky cinematic header
- Elevated content panels
- Styled navigation pills and CTA buttons
- Accessible form focus/error/success states

### 6. Current Tradeoffs

- Hash-based routing is intentionally simple and dependency-light.
- No backend integration yet; booking submission currently confirms on the client.
- Form validation is client-side only and can later be reused with server validation.

## Run Locally

1. `npm install`
2. `npm run dev`
3. Open the local Vite URL in your browser.
