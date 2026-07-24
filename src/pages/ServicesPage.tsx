import React from 'react';
import { ServicesSection } from '../components/ServicesSection';

interface ServicesPageProps {
  onOpenConsultation: (productName?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenConsultation }) => {
  return (
    <div className="pt-24 pb-12 bg-white min-h-screen">
      <ServicesSection onOpenConsultation={onOpenConsultation} />
    </div>
  );
};
