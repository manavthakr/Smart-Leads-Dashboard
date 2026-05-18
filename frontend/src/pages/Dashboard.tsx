import { useEffect, useState } from 'react';
import { leadsApi } from '../api/leads.api';
import { DashboardStats } from '../types';
import { PageLoader, ErrorState } from '../components/ui/States';

const DashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await leadsApi.getStats();
        setStats(response.data ?? null);
      } catch (err) {
        setError('Unable to load dashboard statistics.');
      } finally {
        setIsLoading(false);
      }
    };

    void fetchStats();
  }, []);

  if (isLoading) {
    return <PageLoader />;
  }

  if (error || !stats) {
    return <ErrorState message={error ?? 'Unable to load dashboard.'} />;
  }

  return (
    <div className="min-h-screen p-6 md:p-8">
      <div className="mb-8 flex flex-col gap-2">
        <h1 className="text-3xl font-semibold">Dashboard</h1>
        <p className="text-sm text-muted max-w-2xl">
          Quick overview of your leads and conversion status.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="card">
          <p className="text-sm text-muted">Total leads</p>
          <p className="mt-2 text-4xl font-semibold">{stats.total}</p>
        </div>

        <div className="card">
          <p className="text-sm text-muted">Leads by status</p>
          <ul className="mt-3 space-y-2 text-sm">
            {Object.entries(stats.byStatus).map(([status, count]) => (
              <li key={status} className="flex justify-between gap-4">
                <span>{status}</span>
                <strong>{count}</strong>
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <p className="text-sm text-muted">Leads by source</p>
          <ul className="mt-3 space-y-2 text-sm">
            {Object.entries(stats.bySource).map(([source, count]) => (
              <li key={source} className="flex justify-between gap-4">
                <span>{source}</span>
                <strong>{count}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
