import { useState } from 'react';
import { AuditCtaSection } from './components/AuditCtaSection';
import { BookingModal } from './components/BookingModal';
import { Footer } from './components/Footer';
import { FounderProofSection } from './components/FounderProofSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { calculateLtvMetrics } from './components/LtvSimulator';
import { PlaybookDetailModal } from './components/PlaybookDetailModal';
import { RoleSwitcher } from './components/RoleSwitcher';
import { WorkflowBentoGrid } from './components/WorkflowBentoGrid';
import type { DeEscalationStep, SampleAccount } from './data/retentionData';

export default function App() {
  const [clients, setClients] = useState(30);
  const [retainer, setRetainer] = useState(3000);
  const [currentLifespan, setCurrentLifespan] = useState(7);
  const [extraMonths, setExtraMonths] = useState(4);
  const [hasSimulated, setHasSimulated] = useState(false);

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
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header onBookAuditClick={() => scrollToSection('audit')} />

      <main id="top" className="flex-1">
        <HeroSection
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
          onScheduleAuditClick={() => scrollToSection('audit')}
          onReadMethodClick={() => scrollToSection('playbooks')}
        />

        <FounderProofSection />

        <WorkflowBentoGrid
          onSelectAccount={(account) => setSelectedAccount(account)}
          onSelectStep={(step) => setSelectedStep(step)}
        />

        <RoleSwitcher />

        <AuditCtaSection onOpenBooking={() => setIsBookingOpen(true)} />
      </main>

      <Footer />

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
