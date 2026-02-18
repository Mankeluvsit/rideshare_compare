import { FormEvent, useState } from 'react';

interface Props {
  onCompare: (origin: string, destination: string, passengers: number) => Promise<void>;
}

/**
 * Trip query form to request rideshare comparison from backend.
 */
export function CompareForm({ onCompare }: Props) {
  const [origin, setOrigin] = useState('Times Square');
  const [destination, setDestination] = useState('JFK Airport');
  const [passengers, setPassengers] = useState(1);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    await onCompare(origin, destination, passengers);
  };

  return (
    <form className="card" onSubmit={submit}>
      <h2>Compare Uber vs Lyft</h2>
      <input aria-label="origin" value={origin} onChange={(e) => setOrigin(e.target.value)} />
      <input
        aria-label="destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />
      <input
        aria-label="passengers"
        type="number"
        min={1}
        max={6}
        value={passengers}
        onChange={(e) => setPassengers(Number(e.target.value))}
      />
      <button type="submit">Compare rides</button>
    </form>
  );
}
