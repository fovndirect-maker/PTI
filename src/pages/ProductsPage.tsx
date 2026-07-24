import React, { useState } from 'react';
import { ProductsSection } from '../components/ProductsSection';
import { FeeEstimator } from '../components/FeeEstimator';

interface ProductsPageProps {
  onOpenConsultation: (productName?: string, fee?: number) => void;
  selectedTierFilter?: string | null;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onOpenConsultation,
  selectedTierFilter: initialTierFilter = null
}) => {
  const [tierFilter, setTierFilter] = useState<string | null>(initialTierFilter);

  return (
    <div className="pt-24 pb-12 bg-white min-h-screen space-y-16">
      <ProductsSection
        selectedTierFilter={tierFilter}
        onClearTierFilter={() => setTierFilter(null)}
        onOpenConsultation={onOpenConsultation}
      />
      
      <FeeEstimator onOpenConsultation={onOpenConsultation} />
    </div>
  );
};
