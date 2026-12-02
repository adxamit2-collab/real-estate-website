import type { Property } from '../types';
import PropertyCard from './PropertyCard';

interface PropertyGridProps {
  properties: Property[];
}

function PropertyGrid({ properties }: PropertyGridProps) {
  return (
    <section id="listings">
      <h2>Featured Listings</h2>
      <p className="sub">
        {properties.length} {properties.length === 1 ? 'home' : 'homes'} available
      </p>
      {properties.length > 0 ? (
        <div className="grid">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <p className="empty">
          No homes match those filters. Try widening your budget or area.
        </p>
      )}
    </section>
  );
}

export default PropertyGrid;
