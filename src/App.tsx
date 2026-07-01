import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Loader from "./components/layout/Loader";

import Home from "./pages/Home";
import About from "./pages/About";
import ManufacturerRepresentation from "./pages/ManufacturerRepresentation";
import ConsultingAdvisory from "./pages/ConsultingAdvisory";
import IndustrialMarketing from "./pages/IndustrialMarketing";
import ProfessionalPhotography from "./pages/ProfessionalPhotography";
import ProfessionalVideography from "./pages/ProfessionalVideography";
import CommercialMediaProduction from "./pages/CommercialMediaProduction";
import HeavyEquipmentCampaigns from "./pages/HeavyEquipmentCampaigns";
import TruckAndVanUpfitting from "./pages/TruckAndVanUpfitting";
import Portfolio from "./pages/Portfolio";
import IndustriesServed from "./pages/IndustriesServed";
import Process from "./pages/Process";
import Testimonials from "./pages/Testimonials";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <HelmetProvider>
      <Loader />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/manufacturer-representation" element={<ManufacturerRepresentation />} />
          <Route path="/consulting-advisory" element={<ConsultingAdvisory />} />
          <Route path="/industrial-marketing" element={<IndustrialMarketing />} />
          <Route path="/professional-photography" element={<ProfessionalPhotography />} />
          <Route path="/professional-videography" element={<ProfessionalVideography />} />
          <Route path="/commercial-media-production" element={<CommercialMediaProduction />} />
          <Route path="/heavy-equipment-campaigns" element={<HeavyEquipmentCampaigns />} />
          <Route path="/truck-and-van-upfitting" element={<TruckAndVanUpfitting />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/industries-served" element={<IndustriesServed />} />
          <Route path="/process" element={<Process />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}
