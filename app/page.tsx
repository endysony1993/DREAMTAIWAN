import Hero from '../components/Hero';
import ServiceCards from '../components/ServiceCards';
import CTA from '../components/CTA';
import StudentReview from '../components/StudentReview';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceCards />
      <StudentReview />
      <CTA />
    </>
  );
}
