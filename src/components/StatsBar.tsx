import { useMemo } from 'react';
import { properties } from '../data/properties';

interface Stat {
  label: string;
  value: string;
}

function StatsBar() {
  const stats = useMemo<Stat[]>(() => {
    const areaCount = new Set(properties.map((p) => p.area)).size;
    const rentCount = properties.filter((p) => p.type === 'rent').length;
    const saleCount = properties.filter((p) => p.type === 'sale').length;
    return [
      { label: 'Active listings', value: String(properties.length) },
      { label: 'Areas covered', value: String(areaCount) },
      { label: 'For rent', value: String(rentCount) },
      { label: 'For sale', value: String(saleCount) },
    ];
  }, []);

  return (
    <div className="stats-bar">
      {stats.map((stat) => (
        <div key={stat.label} className="stat">
          <div className="stat-value">{stat.value}</div>
          <div className="stat-label">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}

export default StatsBar;
