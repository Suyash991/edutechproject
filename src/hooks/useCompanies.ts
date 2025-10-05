import { useEffect, useState } from 'react';


export interface Company {

    "id": number;
    "name": string;
    "location": string;
    "industry": string;
    "description": string;
    "employees": number;
    "founded": number;
    "website": string;
}


export default function useCompanies() {
  const [data, setData] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('../data/companies.json');

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const json = await response.json();
      setData(json);
    } catch (err:any) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  return { data, loading, error };
}
