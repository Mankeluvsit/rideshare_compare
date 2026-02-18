import { RideResult } from '../types';

interface Props {
  rides: RideResult[];
}

/**
 * Responsive comparison table with key provider metrics.
 */
export function RideTable({ rides }: Props) {
  if (!rides.length) return <p>No comparison results yet.</p>;

  return (
    <div className="card table-wrap">
      <table>
        <thead>
          <tr>
            <th>Provider</th>
            <th>Price (USD)</th>
            <th>Distance (km)</th>
            <th>ETA (min)</th>
            <th>Availability</th>
          </tr>
        </thead>
        <tbody>
          {rides.map((ride) => (
            <tr key={ride.provider}>
              <td>{ride.provider}</td>
              <td>${ride.priceUsd.toFixed(2)}</td>
              <td>{ride.distanceKm}</td>
              <td>{ride.etaMinutes}</td>
              <td>{ride.availabilityPct}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
