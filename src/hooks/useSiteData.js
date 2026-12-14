import { useEffect, useState } from 'react';
import { loadSiteData } from '../data/dataSource';

export function useSiteData() {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  useEffect(() => { loadSiteData().then(data => setState({ data, loading: false, error: null })).catch(error => setState({ data: null, loading: false, error })); }, []);
  return state;
}
