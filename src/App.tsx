import { useState } from 'react';
import { SIDOX_SERVICES, ServiceId } from './config/sidoxConfig';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { PricingSection } from './components/PricingSection';
import { OrderFormSection } from './components/OrderFormSection';
import { WhatsappContactSection } from './components/WhatsappContactSection';
import { Footer } from './components/Footer';
import { ExportSiteModal } from './components/ExportSiteModal';

export default function App() {
  const [pricingFilter, setPricingFilter] = useState<ServiceId | 'all'>('all');
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>(SIDOX_SERVICES[0].id);
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    SIDOX_SERVICES[0].packages[1]?.id ?? SIDOX_SERVICES[0].packages[0].id
  );
  const [exportModalOpen, setExportModalOpen] = useState(false);

  const handleSelectServiceForPricing = (serviceId: ServiceId) => {
    setPricingFilter(serviceId);
  };

  const handleSelectPackage = (serviceId: ServiceId, packageId: string) => {
    setSelectedServiceId(serviceId);
    setSelectedPackageId(packageId);
  };

  const handleFormServiceChange = (serviceId: ServiceId) => {
    setSelectedServiceId(serviceId);
    const service = SIDOX_SERVICES.find((item) => item.id === serviceId);
    if (service && service.packages.length > 0) {
      const preferred = service.packages.find((p) => p.recommended) ?? service.packages[0];
      setSelectedPackageId(preferred.id);
    }
  };

  return (
    <div className="min-h-screen bg-[#08080A] text-white">
      <Header />
      <main>
        <Hero />
        <ServicesSection onSelectServiceForPricing={handleSelectServiceForPricing} />
        <PricingSection
          activeFilter={pricingFilter}
          onFilterChange={setPricingFilter}
          selectedServiceId={selectedServiceId}
          selectedPackageId={selectedPackageId}
          onSelectPackage={handleSelectPackage}
        />
        <OrderFormSection
          selectedServiceId={selectedServiceId}
          selectedPackageId={selectedPackageId}
          onServiceChange={handleFormServiceChange}
          onPackageChange={setSelectedPackageId}
        />
        <WhatsappContactSection />
      </main>
      <Footer onOpenExportModal={() => setExportModalOpen(true)} />
      <ExportSiteModal
        isOpen={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
      />
    </div>
  );
}
