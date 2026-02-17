import { useEffect, useState } from "react";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ContactPage from "./pages/ContactPage";
import BookRidePage from "./pages/BookRidePage";
import "./App.css";

export default function App() {
  const [route, setRoute] = useState(window.location.hash || "#/");

  useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash || "#/");
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  if (route === "#/about") return <AboutPage />;
  if (route === "#/services") return <ServicesPage />;
  if (route === "#/contact") return <ContactPage />;
  if (route === "#/book") return <BookRidePage />;

  return <HomePage />;
}
