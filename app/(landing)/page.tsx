import Hero from "@/components/home/Hero";
import MainCategories from "@/components/home/MainCategories";
import FeaturedProduct from "@/components/home/FeaturedProduct";
import PopularTraining from "@/components/home/PopularTraining";
import Workflow from "@/components/home/Workflow";
import WhyTefaConnect from "@/components/home/WhyTefaConnect";
import Consultation from "@/components/home/Consultation";
import Testimonials from "@/components/home/Testimonials";
import { ErrorBoundary } from "@/components/common/ErrorBoundary";

export default function HomePage() {
  return (
    <main>
      <ErrorBoundary>
        <Hero />
      </ErrorBoundary>
      <ErrorBoundary>
        <MainCategories />
      </ErrorBoundary>
      <ErrorBoundary>
        <FeaturedProduct />
      </ErrorBoundary>
      <ErrorBoundary>
        <Workflow />
      </ErrorBoundary>
      <ErrorBoundary>
        <PopularTraining />
      </ErrorBoundary>
      <ErrorBoundary>
        <WhyTefaConnect />
      </ErrorBoundary>
      <ErrorBoundary>
        <Consultation />
      </ErrorBoundary>
      <ErrorBoundary>
        <Testimonials />
      </ErrorBoundary>
    </main>
  );
}
