import { useState } from 'react';
import { AuditCtaSection } from './components/AuditCtaSection';
import { BookingModal } from './components/BookingModal';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FounderProofSection } from './components/FounderProofSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowWeWorkSection } from './components/HowWeWorkSection';
import { calculateLtvMetrics } from './components/LtvSimulator';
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
  const [hasSimulated, setHasSimulated] = useState(false);

  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<SampleAccount | null>(
    null
  );
  const [selectedStep, setSelectedStep] = useState<DeEscalationStep | null>(
    null
  );

  const simulatorValues = calculateLtvMetrics(
    clients,
    retainer,
    currentLifespan,
    extraMonths
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface overflow-x-clip">
      <Header onBookAuditClick={() => scrollToSection('audit')} />

      <main id="top" className="flex-1">
        <HeroSection
          onScheduleAuditClick={() => scrollToSection('audit')}
          onOpenCalculatorClick={() => setIsCalculatorOpen(true)}
        />

        <FounderProofSection />

        <PainPointsSection />

        <WorkflowBentoGrid
          onSelectAccount={(account) => setSelectedAccount(account)}
          onSelectStep={(step) => setSelectedStep(step)}
          onBookAuditClick={() => scrollToSection('audit')}
        />

        <HowWeWorkSection />

        <MeetFounderSection />

        <WhoWeWorkWithSection />

        <FaqSection />

        <AuditCtaSection onOpenBooking={() => setIsBookingOpen(true)} />
      </main>

      <Footer />

      <LtvCalculatorModal
        isOpen={isCalculatorOpen}
        clients={clients}
        retainer={retainer}
        currentLifespan={currentLifespan}
        extraMonths={extraMonths}
        onClientsChange={(value) => {
          setClients(value);
          setHasSimulated(true);
        }}
        onRetainerChange={(value) => {
          setRetainer(value);
          setHasSimulated(true);
        }}
        onCurrentLifespanChange={(value) => {
          setCurrentLifespan(value);
          setHasSimulated(true);
        }}
        onExtraMonthsChange={(value) => {
          setExtraMonths(value);
          setHasSimulated(true);
        }}
        onClose={() => setIsCalculatorOpen(false)}
        onBookAuditClick={() => setIsBookingOpen(true)}
      />

      <PlaybookDetailModal
        account={selectedAccount}
        step={selectedStep}
        onClose={() => {
          setSelectedAccount(null);
          setSelectedStep(null);
        }}
        onBookAudit={() => setIsBookingOpen(true)}
      />

      <BookingModal
        isOpen={isBookingOpen}
        hasSimulated={hasSimulated}
        simulatorValues={simulatorValues}
        onClose={() => setIsBookingOpen(false)}
      />
    </div>
  );
}
