
import Navigation from './components/Navigation';
import Hero from './sections/Hero';
import Problem from './sections/Problem';
import Solution from './sections/Solution';
import HowItWorks from './sections/HowItWorks';
import Architecture from './sections/Architecture';
import OfflineFirst from './sections/OfflineFirst';
import VisualSearch from './sections/VisualSearch';
import Discovery from './sections/Discovery';
import Demo from './sections/Demo';
import Impact from './sections/Impact';
import Differentiators from './sections/Differentiators';
import Roadmap from './sections/Roadmap';
import ProjectInfo from './sections/ProjectInfo';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="font-sans antialiased text-parchment bg-background min-h-screen selection:bg-gold-muted selection:text-background">
      <Navigation />
      
      <main>
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <Architecture />
        <OfflineFirst />
        <VisualSearch />
        <Discovery />
        <Demo />
        <Impact />
        <Differentiators />
        <Roadmap />
        <ProjectInfo />
      </main>

      <Footer />
    </div>
  );
}

export default App;
