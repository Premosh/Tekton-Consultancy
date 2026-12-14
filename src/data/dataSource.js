export async function loadSiteData() {
  const response = await fetch('/data.json');
  if (!response.ok) throw new Error(`Unable to load site data (${response.status})`);
  return response.json();
}
