import type { Property } from '../types';

interface PropertyCardProps {
  property: Property;
}

function PropertyCard({ property }: PropertyCardProps) {
  return (
    <article className="card">
      <img src={property.image} alt={property.title} loading="lazy" />
      <div className="card-body">
        <span className="tag">
          {property.type === 'rent' ? 'FOR RENT' : 'FOR SALE'} • {property.area}
        </span>
        <div className="price">{property.priceLabel}</div>
        <h3>{property.title}</h3>
        <div className="meta">
          <span>🛏 {property.beds} Bed</span>
          <span>🛁 {property.baths} Bath</span>
          <span>📐 {property.sqft} sqft</span>
        </div>
      </div>
    </article>
  );
}

export default PropertyCard;
