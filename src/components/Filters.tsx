import { areas, budgetOptions } from '../data/properties';
import type { FilterState, ListingType } from '../types';

interface FiltersProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
}

function Filters({ filters, onChange }: FiltersProps) {
  return (
    <div className="filters">
      <select
        aria-label="Area"
        value={filters.area}
        onChange={(e) => onChange({ ...filters, area: e.target.value })}
      >
        {areas.map((area) => (
          <option key={area} value={area}>
            {area === 'all' ? 'All Areas' : area}
          </option>
        ))}
      </select>
      <select
        aria-label="Listing type"
        value={filters.type}
        onChange={(e) =>
          onChange({ ...filters, type: e.target.value as ListingType | 'all' })
        }
      >
        <option value="all">Rent or Buy</option>
        <option value="rent">For Rent</option>
        <option value="sale">For Sale</option>
      </select>
      <select
        aria-label="Budget"
        value={filters.maxBudget}
        onChange={(e) =>
          onChange({ ...filters, maxBudget: Number(e.target.value) })
        }
      >
        {budgetOptions.map((option) => (
          <option key={option.label} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Filters;
