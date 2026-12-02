import type { ReactNode } from 'react';

interface HeroProps {
  children: ReactNode;
}

function Hero({ children }: HeroProps) {
  return (
    <div className="hero">
      <h1>Find a home you'll love</h1>
      <p>
        Browse verified apartments and houses for rent and sale across the city
        — filter by area and budget in seconds.
      </p>
      {children}
    </div>
  );
}

export default Hero;
