import Hero from "@/components/home/Hero";
import MainCategories from "@/components/home/MainCategories";
import FeaturedProduct from "@/components/home/FeaturedProduct";
import PopularTraining from "@/components/home/PopularTraining";
import Workflow from "@/components/home/Workflow";
import WhyTefaConnect from "@/components/home/WhyTefaConnect";
import Consultation from "@/components/home/Consultation";
import Testimonials from "@/components/home/Testimonials";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <MainCategories />
      <FeaturedProduct />
      <Workflow />
      <PopularTraining />
      <WhyTefaConnect />
      <Consultation />
      <Testimonials />
    </main>
  );
}
