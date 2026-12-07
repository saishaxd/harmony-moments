import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Experiences from "./pages/Experiences";
import ExperienceDetails from "./pages/ExperienceDetails";
import Occasions from "./pages/Occasions";
import OccasionDetails from "./pages/OccasionDetails";
import Gallery from "./pages/Gallery";

function Placeholder({ title }: { title: string }) {
  return (
    <div className="container section-padding">
      <p className="section-label">HARMONY MOMENTS</p>
      <h1 className="section-title">{title}</h1>
      <p className="section-description">Something beautiful is coming soon.</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />

          <Route path="/experiences" element={<Experiences />} />
          <Route path="/experiences/:slug" element={<ExperienceDetails />} />

          <Route path="/occasions" element={<Occasions />} />

          <Route path="/occasions/:slug" element={<OccasionDetails />} />

          <Route path="/gallery" element={<Gallery />} />

          <Route path="/about" element={<Placeholder title="Our Story" />} />

          <Route
            path="/contact"
            element={<Placeholder title="Get In Touch" />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
