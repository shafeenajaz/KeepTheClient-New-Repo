import { useState } from 'react';
import { AuditCtaSection } from './components/AuditCtaSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FounderProofSection } from './components/FounderProofSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowWeWorkSection } from './components/HowWeWorkSection';
import { LtvCalculatorModal } from './components/LtvCalculatorModal';
import { MeetFounderSection } from './components/MeetFounderSection';
import { PainPointsSection } from './components/PainPointsSection';
import { PlaybookDetailModal } from './components/PlaybookDetailModal';
import { WhoWeWorkWithSection } from './components/WhoWeWorkWithSection';
import { WorkflowBentoGrid } from './components/WorkflowBentoGrid';
import type { DeEscalationStep, SampleAccount } from './data/retentionData';

export default function App() {
  const [clients, setClients] = useState(30);
  const [retainer, setRetainer] = useState(3000);
  const [currentLifespan, setCurrentLifespan] = useState(7);
  const [extraMonths, setExtraMonths] = useState(4);

  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<SampleAccount | null>(
    null
  );
  const [selectedStep, setSelectedStep] = useState<DeEscalationStep | null>(
    null
  );

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface overflow-x-clip">
      <Header />

      <main id="top" className="flex-1">
        <HeroSection onOpenCalculatorClick={() => setIsCalculatorOpen(true)} />

        <FounderProofSection />

        <PainPointsSection />

        <WorkflowBentoGrid
          onSelectAccount={(account) => setSelectedAccount(account)}
          onSelectStep={(step) => setSelectedStep(step)}
        />

        <HowWeWorkSection />

        <MeetFounderSection />

        <WhoWeWorkWithSection />

        <FaqSection />

        <AuditCtaSection />
      </main>

      <Footer />

      <LtvCalculatorModal
        isOpen={isCalculatorOpen}
        clients={clients}
        retainer={retainer}
        currentLifespan={currentLifespan}
        extraMonths={extraMonths}
        onClientsChange={setClients}
        onRetainerChange={setRetainer}
        onCurrentLifespanChange={setCurrentLifespan}
        onExtraMonthsChange={setExtraMonths}
        onClose={() => setIsCalculatorOpen(false)}
      />

      <PlaybookDetailModal
        account={selectedAccount}
        step={selectedStep}
        onClose={() => {
          setSelectedAccount(null);
          setSelectedStep(null);
        }}
      />
    </div>
  );
}
