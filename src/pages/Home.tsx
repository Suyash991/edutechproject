import React, { useEffect, useMemo, useState } from 'react'
import useCompanies from '../hooks/useCompanies.ts';
import CompanyCard from '../components/CompanyCard.tsx';
import FiltersBar from '../components/FiltersBar.tsx';
import Pagination from '../components/Paginaton.tsx';

export default function Home(){
  const { data, loading, error } = useCompanies();
  const [filters, setFilters] = useState({ search: '', location: '', industry: '' });
  const [page, setPage] = useState(1);
  const perPage = 8;

  const filtered = useMemo(() => {
    if (!data) return [];
    return data.filter(c => {
      const matchesName = c.name.toLowerCase().includes(filters.search?.toLowerCase() || '');
      const matchesLocation = filters.location ? c.location === filters.location : true;
      const matchesIndustry = filters.industry ? c.industry === filters.industry : true;
      return matchesName && matchesLocation && matchesIndustry;
    });
  }, [data, filters]);

  const paginated = useMemo(() => {
    const start = (page - 1) * perPage;
    return filtered.slice(start, start + perPage);
  }, [filtered, page]);

  if (loading) return <div>Loading companies…</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div style={{ padding: '16px' }}>
      <FiltersBar companies={data} onFilterChange={(f:any) => { setFilters(f); setPage(1); }} />
      <div  style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'start' }}>
        {paginated.map(c => <CompanyCard key={c.id} company={c} />)}
      </div>

      <Pagination total={filtered.length} perPage={perPage} page={page} setPage={setPage}/>
    </div>
  );
}
