import Navbar from '@/components/shared/Navbar';
import HeroSection from '@/components/landing/HeroSection';
import FeaturesSection from '@/components/landing/FeaturesSection';
import BenefitsSection from '@/components/landing/BenefitsSection';
import Footer from '@/components/shared/Footer';

export const metadata = {
  title: '',
};

export default function Home() {
  return (
    <main className='flex min-h-screen w-full max-w-[100vw] flex-col overflow-x-hidden bg-slate-50'>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <BenefitsSection />
      <Footer />
    </main>
  );
}
