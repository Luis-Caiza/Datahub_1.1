import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from '@/components/organisms/Sidebar';
import { Header } from '@/components/organisms/Header';
import { OverviewSection } from '@/components/sections/OverviewSection';
import { AnalysisSection } from '@/components/sections/AnalysisSection';
import { PredictionSection } from '@/components/sections/PredictionSection';
import { PrescriptiveSection } from '@/components/sections/PrescriptiveSection';
import { GeographicSection } from '@/components/sections/GeographicSection';
import { DataRepositorySection } from '@/components/sections/DataRepositorySection';
import { cn } from '@/lib/utils';

const sectionTitles: Record<string, string> = {
  overview: 'Vista General',
  geographic: 'Análisis Geográfico',
  analysis: 'Correlación y Factores Clave',
  prediction: 'Centro de Predicción',
  scenarios: 'Laboratorio Prescriptivo',
  data: 'Repositorio de Datos',
};

const pageVariants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
};

export function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Determinar la sección activa desde la URL
  const getActiveSectionFromPath = (pathname: string) => {
    const path = pathname.slice(1); // Remover el '/'
    return path === '' ? 'overview' : path;
  };

  const activeSection = getActiveSectionFromPath(location.pathname);

  // Función para cambiar de sección navegando a nueva URL
  const handleSectionChange = (section: string) => {
    const path = section === 'overview' ? '/' : `/${section}`;
    navigate(path);
  };

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const renderSection = () => {
    const sections: Record<string, JSX.Element> = {
      overview: <OverviewSection />,
      geographic: <GeographicSection />,
      analysis: <AnalysisSection />,
      prediction: <PredictionSection />,
      scenarios: <PrescriptiveSection />,
      data: <DataRepositorySection />,
    };
    return sections[activeSection] || <OverviewSection />;
  };

  return (
    <div className="flex h-screen w-full bg-background">
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <div
        className={cn(
          'fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0',
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <Sidebar activeSection={activeSection} onSectionChange={handleSectionChange} />
      </div>

      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
        <Header onMenuClick={() => setIsMobileMenuOpen(true)} title={sectionTitles[activeSection]} />

        <main className="flex-1 overflow-auto p-4 lg:p-6">
          <div className="mx-auto max-w-7xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                {renderSection()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
