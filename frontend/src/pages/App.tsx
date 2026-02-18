import { useState } from 'react';
import { apiRequest } from '../api/client';
import { AuthForm } from '../components/AuthForm';
import { CompareForm } from '../components/CompareForm';
import { RideTable } from '../components/RideTable';
import { useAuth } from '../hooks/useAuth';
import { CompareResponse, RideResult } from '../types';

/**
 * Main application page orchestrating auth and comparison flow.
 */
export function App() {
  const auth = useAuth();
  const [rides, setRides] = useState<RideResult[]>([]);
  const [error, setError] = useState('');

  async function fetchComparison(origin: string, destination: string, passengers: number) {
    setError('');
    try {
      const params = new URLSearchParams({ origin, destination, passengers: String(passengers) });
      const data = await apiRequest<CompareResponse>(`/api/rides/compare?${params.toString()}`, {}, auth.token || undefined);
      setRides(data.results);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to compare rides');
    }
  }

  return (
    <main className="container">
      <h1>Rideshare Compare</h1>
      {!auth.token ? (
        <AuthForm onLogin={auth.login} onRegister={auth.register} />
      ) : (
        <>
          <div className="toolbar">
            <p>Signed in as {auth.email}</p>
            <button onClick={auth.logout}>Logout</button>
          </div>
          <CompareForm onCompare={fetchComparison} />
          {error && <p className="error">{error}</p>}
          <RideTable rides={rides} />
        </>
      )}
    </main>
  );
}
