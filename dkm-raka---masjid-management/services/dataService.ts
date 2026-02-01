
/**
 * Data Service for DKM RAKA
 * Handles local storage and provides a hook for Google Sheets sync.
 */

const GOOGLE_SHEETS_URL = ""; // Provide your Google Apps Script Web App URL here

export const syncToGoogleSheets = async (tableName: string, action: 'CREATE' | 'UPDATE' | 'DELETE', data: any) => {
  if (!GOOGLE_SHEETS_URL) {
    console.info("Google Sheets integration is ready but URL is not configured.");
    return;
  }
  
  try {
    const response = await fetch(GOOGLE_SHEETS_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tableName, action, data })
    });
    return response;
  } catch (error) {
    console.error("Sync Error:", error);
  }
};

export const loadData = <T>(key: string, defaultValue: T): T => {
  const saved = localStorage.getItem(`dkm_raka_${key}`);
  return saved ? JSON.parse(saved) : defaultValue;
};

export const saveData = (key: string, data: any) => {
  localStorage.setItem(`dkm_raka_${key}`, JSON.stringify(data));
};
