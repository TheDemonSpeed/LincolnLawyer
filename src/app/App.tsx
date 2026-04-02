import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { ClientLogos } from './components/ClientLogos';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Insights } from './components/Insights';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <ClientLogos />
        <WhyChooseUs />
        <Insights />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}