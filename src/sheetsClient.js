// Initialize with your service account and spreadsheet ID
const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;
const SPREADSHEET_ID = import.meta.env.VITE_SPREADSHEET_ID;
const RANGE = 'Sheet1!A:B';

export async function fetchSheetData() {
  if (!API_KEY || !SPREADSHEET_ID) {
    throw new Error('Missing VITE_GOOGLE_API_KEY or VITE_SPREADSHEET_ID in .env');
  }

  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/${RANGE}?key=${API_KEY}`;

  const response = await fetch(url);
  if (!response.ok) throw new Error(`Sheets API error: ${response.status}`);

  const data = await response.json();
  const rows = data.values || [];

  return rows.map(row => ({
    title: row[0] || '',
    details: row[1] || ''
  }));
}

export function searchData(data, query) {
  if (!query.trim()) return [];

  const lowerQuery = query.toLowerCase();
  return data.filter(item =>
    item.title.toLowerCase().includes(lowerQuery)
  );
}
