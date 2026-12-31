import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Layout } from './components/layout/Layout';
import { SERVICES } from './data/gssData';
import { HomePage } from './pages/HomePage';
import { ServicesOverviewPage } from './pages/ServicesOverviewPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { WhyGssPage } from './pages/WhyGssPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { QualityCompliancePage } from './pages/QualityCompliancePage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/index.html" element={<HomePage />} />
            <Route path="/services" element={<ServicesOverviewPage />} />
            {SERVICES.map((service) => (
              <Route
                key={service.id}
                path={service.path}
                element={<ServiceDetailPage service={service} />}
              />
            ))}
            <Route path="/why-gss" element={<WhyGssPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/quality-compliance" element={<QualityCompliancePage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
            <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
