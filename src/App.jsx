import { useEffect, useState } from 'react';
import ActionSection from './components/ActionSection.jsx';
import Footer from './components/Footer.jsx';
import {
  AboutModal,
  IntranetModal,
  ReportModal,
  ReportSuccessModal,
  SpeciesModal,
} from './components/Modals.jsx';
import NavbarHero from './components/NavbarHero.jsx';
import OrganizationsSection from './components/OrganizationsSection.jsx';
import SpeciesSection from './components/SpeciesSection.jsx';
import VideosSection from './components/VideosSection.jsx';
import {
  DEFAULT_REPORTS,
  SESSION_KEY,
  formatNow,
  generateNextCode,
  loadReports,
  saveReports,
} from './data/reports.js';
import { SPECIES_LIST } from './data/species.js';

export default function App() {
  const [reports, setReports] = useState(() => loadReports());
  const [activeModal, setActiveModal] = useState(null);
  const [selectedSpecies, setSelectedSpecies] = useState(null);
  const [lastReportCode, setLastReportCode] = useState(null);
  const [isAdminAuth, setIsAdminAuth] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });

  const closeAllModals = () => {
    setActiveModal(null);
    setSelectedSpecies(null);
    setLastReportCode(null);
  };

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash === '#modal-denuncia') {
        setSelectedSpecies(null);
        setLastReportCode(null);
        setActiveModal('modal-denuncia');
      } else if (hash === '#modal-intranet') {
        setSelectedSpecies(null);
        setLastReportCode(null);
        setActiveModal('modal-intranet');
      } else if (hash === '#modal-nosotros') {
        setSelectedSpecies(null);
        setLastReportCode(null);
        setActiveModal('modal-nosotros');
      } else if (hash.startsWith('#ficha-')) {
        const sp = SPECIES_LIST.find((item) => `#ficha-${item.id}` === hash);
        if (sp) {
          setActiveModal(null);
          setLastReportCode(null);
          setSelectedSpecies(sp);
        }
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeAllModals();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleOpenModal = (modalId) => {
    setSelectedSpecies(null);
    setLastReportCode(null);
    setActiveModal(modalId);
  };

  const handleSelectSpecies = (species) => {
    setActiveModal(null);
    setLastReportCode(null);
    setSelectedSpecies(species);
  };

  const handleSubmitReport = (payload) => {
    const newCode = generateNextCode(reports);
    const newReport = {
      id: newCode,
      fecha: formatNow(),
      ...payload,
      estado: 'Pendiente',
    };
    const updated = [newReport, ...reports];
    setReports(updated);
    saveReports(updated);
    setActiveModal(null);
    setSelectedSpecies(null);
    setLastReportCode(newCode);
  };

  const handleUpdateStatus = (reportId, nextStatus) => {
    const updated = reports.map((item) =>
      item.id === reportId ? { ...item, estado: nextStatus } : item
    );
    setReports(updated);
    saveReports(updated);
  };

  const handleDeleteReport = (reportId) => {
    const updated = reports.filter((item) => item.id !== reportId);
    setReports(updated);
    saveReports(updated);
  };

  const handleResetDemo = () => {
    const reset = [...DEFAULT_REPORTS];
    setReports(reset);
    saveReports(reset);
  };

  const handleLoginSuccess = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignorar si sessionStorage no está disponible
    }
    setIsAdminAuth(true);
  };

  const handleLogout = () => {
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignorar si sessionStorage no está disponible
    }
    setIsAdminAuth(false);
  };

  return (
    <>
      <NavbarHero onOpenModal={handleOpenModal} />

      <main>
        <SpeciesSection onSelectSpecies={handleSelectSpecies} />
        <ActionSection onOpenReport={() => handleOpenModal('modal-denuncia')} />
        <VideosSection />
        <OrganizationsSection />
      </main>

      <Footer onOpenIntranet={() => handleOpenModal('modal-intranet')} />

      <SpeciesModal
        species={selectedSpecies}
        onClose={() => setSelectedSpecies(null)}
        onGoToReport={() => handleOpenModal('modal-denuncia')}
      />

      <ReportModal
        isOpen={activeModal === 'modal-denuncia'}
        onClose={closeAllModals}
        onSubmitReport={handleSubmitReport}
      />

      <ReportSuccessModal
        reportCode={lastReportCode}
        onClose={closeAllModals}
      />

      <AboutModal
        isOpen={activeModal === 'modal-nosotros'}
        onClose={closeAllModals}
      />

      <IntranetModal
        isOpen={activeModal === 'modal-intranet'}
        onClose={closeAllModals}
        isAuthenticated={isAdminAuth}
        onLoginSuccess={handleLoginSuccess}
        onLogout={handleLogout}
        reports={reports}
        onUpdateStatus={handleUpdateStatus}
        onDeleteReport={handleDeleteReport}
        onResetDemo={handleResetDemo}
        onNewReport={() => handleOpenModal('modal-denuncia')}
      />
    </>
  );
}
