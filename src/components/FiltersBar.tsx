import React, { useState, useMemo } from 'react';
import TextField from '@mui/material/TextField';
import type { Company } from '../hooks/useCompanies.ts';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';

export default function FiltersBar({ companies, onFilterChange }: { companies: Company[], onFilterChange: Function }) {
  const [search, setSearch] = useState('');
  const locations = useMemo(() => [...new Set(companies.map(c => c.location))], [companies]);
  const industries = useMemo(() => [...new Set(companies.map(c => c.industry))], [companies]);
  const [location, setLocation] = useState('');
  const [industry, setIndustry] = useState('');

  
  return (
    <div className="filtersbar" style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
      <TextField id="outlined-basic" label="Search Here" variant="outlined" value={search}  onChange={(e) => { setSearch(e.target.value); onFilterChange({ search: e.target.value, location, industry }); }} />
    <FormControl sx={{ minWidth: 120 }}>
     <InputLabel id="demo-simple-select-label">Location</InputLabel>
      <Select
    labelId="demo-simple-select-label"
    id="demo-simple-select"
    value={location}
    label="Location"
    aria-placeholder='Location'
    sx={{ minWidth: 120 }}
    onChange={e => { setLocation(e.target.value); onFilterChange({ search, location: e.target.value, industry }); }}
  >
 <MenuItem  value={""}>{"All Location"}</MenuItem>
        {locations.map(l =>  <MenuItem key={l} value={l}>{l}</MenuItem>)}

  </Select>
  
  </FormControl>
  <FormControl sx={{ minWidth: 120 }}>
    <InputLabel id="demo-simple-select-label">Industries</InputLabel>
  <Select
    labelId="demo-simple-select-label"
    id="demo-simple-select"
    value={industry}
    label="Industries"
    onChange={e => { setIndustry(e.target.value); onFilterChange({ search, location, industry: e.target.value }); }}
  >
    <MenuItem  value={""}>{"All Indutries"}</MenuItem>
  {industries.map(i => <MenuItem key={i} value={i}>{i}</MenuItem>)}
  </Select>
  </FormControl>

  
      
    </div>
  );
}
