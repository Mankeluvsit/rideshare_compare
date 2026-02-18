import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RideTable } from '../components/RideTable';

describe('RideTable', () => {
  it('renders rows for each ride result', () => {
    render(
      <RideTable
        rides={[
          { provider: 'Uber', priceUsd: 14.2, distanceKm: 6.1, etaMinutes: 13, availabilityPct: 80 },
          { provider: 'Lyft', priceUsd: 13.8, distanceKm: 6.1, etaMinutes: 12, availabilityPct: 78 }
        ]}
      />
    );

    expect(screen.getByText('Uber')).toBeInTheDocument();
    expect(screen.getByText('Lyft')).toBeInTheDocument();
    expect(screen.getByText('$14.20')).toBeInTheDocument();
  });
});
