import { useEffect, useState } from 'react';
import { leadsApi } from '../api/leads.api';
import {
  Lead,
  LeadFilters,
  LeadSource,
  LeadStatus,
  PaginationMeta,
  SortOrder,
} from '../types';
import { PageLoader, ErrorState, EmptyState } from '../components/ui/States';
import { Input, Select } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useDebounce } from '../hooks/useDebounce';

const statusOptions: { value: LeadStatus; label: string }[] = [
  { value: 'New', label: 'New' },
  { value: 'Contacted', label: 'Contacted' },
  { value: 'Qualified', label: 'Qualified' },
  { value: 'Lost', label: 'Lost' },
];

const sourceOptions: { value: LeadSource; label: string }[] = [
  { value: 'Website', label: 'Website' },
  { value: 'Instagram', label: 'Instagram' },
  { value: 'Referral', label: 'Referral' },
];

const sortOptions: { value: SortOrder; label: string }[] = [
  { value: 'latest', label: 'Latest' },
  { value: 'oldest', label: 'Oldest' },
];

const LeadsPage: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<LeadFilters>({
    status: '',
    source: '',
    search: '',
    sort: 'latest',
    page: 1,
    limit: 20,
  });

  const debouncedSearch = useDebounce(filters.search ?? '', 350);

  useEffect(() => {
    const fetchLeads = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await leadsApi.getLeads({
          status: filters.status,
          source: filters.source,
          search: debouncedSearch,
          sort: filters.sort,
          page: filters.page,
          limit: filters.limit,
        });
        setLeads(response.data ?? []);
        setPagination(response.pagination ?? null);
      } catch (err) {
        setError('Unable to load leads.');
      } finally {
        setIsLoading(false);
      }
    };

    void fetchLeads();
  }, [filters.status, filters.source, filters.sort, filters.page, filters.limit, debouncedSearch]);

  const handleFilterChange = (field: keyof LeadFilters, value: string | number) => {
    setFilters((current) => ({
      ...current,
      [field]: value,
      page:
        field === 'search' || field === 'status' || field === 'source' || field === 'sort'
          ? 1
          : current.page,
    }));
  };

  const handlePageChange = (newPage: number) => {
    if (newPage < 1) return;
    setFilters((current) => ({
      ...current,
      page: newPage,
    }));
  };

  const handleReset = () => {
    setFilters({
      status: '',
      source: '',
      search: '',
      sort: 'latest',
      page: 1,
      limit: 20,
    });
  };

  if (isLoading) {
    return <PageLoader />;
  }

  if (error) {
    return <ErrorState message={error} />;
  }

  return (
    <div className="min-h-screen p-6 md:p-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Leads</h1>
          <p className="text-sm text-muted">Browse leads with filters, search, and sort.</p>
        </div>
      </div>

      <div className="mb-6 grid gap-4 md:grid-cols-4">
        <Select
          label="Status"
          placeholder="All statuses"
          options={statusOptions}
          value={filters.status ?? ''}
          onChange={(e) => handleFilterChange('status', e.target.value)}
        />
        <Select
          label="Source"
          placeholder="All sources"
          options={sourceOptions}
          value={filters.source ?? ''}
          onChange={(e) => handleFilterChange('source', e.target.value)}
        />
        <Input
          label="Search"
          placeholder="Search by name or email"
          value={filters.search ?? ''}
          onChange={(e) => handleFilterChange('search', e.target.value)}
        />
        <div className="grid gap-2">
          <Select
            label="Sort"
            options={sortOptions}
            value={filters.sort ?? 'latest'}
            onChange={(e) => handleFilterChange('sort', e.target.value)}
          />
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={handleReset}>
              Reset filters
            </Button>
            <Button variant="ghost" size="sm" onClick={() => leadsApi.exportCSV(filters)}>
              Export CSV
            </Button>
          </div>
        </div>
      </div>

      {leads.length === 0 ? (
        <EmptyState
          title="No leads matched"
          description="Try changing the search term or filter selection."
        />
      ) : (
        <>
          <div className="overflow-x-auto rounded-3xl border border-app bg-surface">
            <table className="min-w-full text-left text-sm text-app">
              <thead className="border-b border-app bg-surface-2 text-xs uppercase tracking-[0.12em] text-muted">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Source</th>
                  <th className="px-4 py-3">Created</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead._id} className="border-b border-app last:border-b-0 hover:bg-surface-2">
                    <td className="px-4 py-4">{lead.name}</td>
                    <td className="px-4 py-4">{lead.email}</td>
                    <td className="px-4 py-4">{lead.status}</td>
                    <td className="px-4 py-4">{lead.source}</td>
                    <td className="px-4 py-4">{new Date(lead.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {pagination && (
            <div className="mt-4 flex flex-col gap-3 rounded-3xl border border-app bg-surface-2 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm text-muted">
                Showing page {pagination.page} of {pagination.totalPages} · {pagination.total} leads total
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={pagination.page <= 1}
                  onClick={() => handlePageChange(pagination.page - 1)}
                >
                  Previous
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={pagination.page >= pagination.totalPages}
                  onClick={() => handlePageChange(pagination.page + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default LeadsPage;
