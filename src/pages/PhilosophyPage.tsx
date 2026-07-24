import React from 'react';
import { TowerPhilosophy } from '../components/TowerPhilosophy';
import { IpaLivingSection } from '../components/IpaLivingSection';

interface PhilosophyPageProps {
  onOpenConsultation: (productName?: string) => void;
  onNavigateProducts: () => void;
}

export const PhilosophyPage: React.FC<PhilosophyPageProps> = ({
  onOpenConsultation,
  onNavigateProducts
}) => {
  return (
    <div className="pt-24 pb-12 bg-white min-h-screen space-y-16">
      <TowerPhilosophy
        onOpenConsultation={onOpenConsultation}
        onNavigateProducts={onNavigateProducts}
      />
      <IpaLivingSection
        onOpenConsultation={() => onOpenConsultation('Hệ Sinh Thái IPA Living')}
      />
    </div>
  );
};
