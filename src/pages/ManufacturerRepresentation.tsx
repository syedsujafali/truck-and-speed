import ServicePageTemplate from "../components/ServicePageTemplate";
import { manufacturerRepresentation } from "../data/servicePages";

export default function ManufacturerRepresentation() {
  return <ServicePageTemplate data={manufacturerRepresentation} />;
}
