import { Footer } from "../landing-page/Footer";
import { Hero } from "./Hero";
import { Cta } from "../landing-page/Cta";
import { Banner } from "../landing-page/Banner";
import { PreviewProduct } from "../landing-page/PreviewProduct";
import { ServiceMb } from "../landing-page/ServiceMb ";

export const LandingPage = () => {
  return (
    <div className="bg-gray-100 md:bg-white">
      <Hero />
      <Banner />
      <ServiceMb />
      <PreviewProduct />
      <Cta />
      <Footer />
    </div>
  );
};
