import React from 'react';
import type { Company } from '../hooks/useCompanies.ts';
export default function CompanyCard({ company }:{ company: Company }) {
  return (
    <div tabIndex={0} style={{ border: '1px solid #ccc',width:"25%", display:"flex", flexDirection:"column", flexWrap:"wrap",gap:"4px", borderRadius: '8px', padding: '16px', boxShadow: '2px 2px 12px rgba(0,0,0,0.1)' }}>
      <h3 >{company.name}</h3>
      <p>{company.industry} • {company.location}</p>
      <p>{company.employees} employees • Founded {company.founded}</p>
      <a href={company.website} target="_blank" rel="noreferrer">Website</a>
    </div>
  );
}
