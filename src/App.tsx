/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ManifestoSection } from './components/ManifestoSection';
import { ResearchDomainsSection } from './components/ResearchDomainsSection';
import { EpistemicLabSection } from './components/EpistemicLabSection';
import { FlourishingSection } from './components/FlourishingSection';
import { PublicationsSection } from './components/PublicationsSection';
import { PeopleSection } from './components/PeopleSection';
import { CollaborateFooter } from './components/CollaborateFooter';

export default function App() {
  const scrollToSection = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#080B0E] text-[#F1EFE8]">
      <Navbar onNavigate={scrollToSection} />
      <main>
        <HeroSection
          onExploreResearch={() => scrollToSection('research')}
          onExploreTools={() => scrollToSection('tools')}
        />
        <ManifestoSection />
        <ResearchDomainsSection />
        <EpistemicLabSection />
        <FlourishingSection />
        <PublicationsSection />
        <PeopleSection />
      </main>
      <CollaborateFooter onNavigate={scrollToSection} />
    </div>
  );
}
