import { useMemo, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Filters from './components/Filters';
import StatsBar from './components/StatsBar';
import PropertyGrid from './components/PropertyGrid';
import Footer from './components/Footer';
import { budgetOptions, properties } from './data/properties';
import type { FilterState } from './types';

const initialFilters: FilterState = {
  area: 'all',
  type: 'all',
  maxBudget: budgetOptions[0].value,
};

function App() {
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  const visibleProperties = useMemo(
    () =>
      properties.filter(
        (property) =>
          (filters.area === 'all' || property.area === filters.area) &&
          (filters.type === 'all' || property.type === filters.type) &&
          property.priceValue <= filters.maxBudget,
      ),
    [filters],
  );

  return (
    <>
      <Header />
      <main>
        <Hero>
          <Filters filters={filters} onChange={setFilters} />
        </Hero>
        <StatsBar />
        <PropertyGrid properties={visibleProperties} />
      </main>
      <Footer />
    </>
  );
}

export default App;
