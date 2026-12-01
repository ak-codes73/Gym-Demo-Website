/**
 * Admission & Saved Calculator Storage Service
 * Currently backed by localStorage. Designed with an async interface
 * so a Node/Express/MongoDB API client can be dropped in later.
 */

const ADMISSIONS_KEY = 'ironforge_admissions_v1';
const SAVED_RESULTS_KEY = 'ironforge_saved_tools_v1';

export const admissionService = {
  async submitApplication(payload) {
    const record = {
      id: `IF-${Date.now().toString(36).toUpperCase()}`,
      submittedAt: new Date().toISOString(),
      status: 'pending_onboarding',
      ...payload,
    };

    const existing = this.getApplications();
    existing.unshift(record);
    localStorage.setItem(ADMISSIONS_KEY, JSON.stringify(existing));

    // Future backend hook:
    // const res = await fetch('/api/admissions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(record) });
    // return res.json();

    return record;
  },

  getApplications() {
    try {
      const raw = localStorage.getItem(ADMISSIONS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },
};

export const savedResultsService = {
  save(results) {
    localStorage.setItem(
      SAVED_RESULTS_KEY,
      JSON.stringify({ ...results, savedAt: new Date().toISOString() })
    );
  },

  load() {
    try {
      const raw = localStorage.getItem(SAVED_RESULTS_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },
};
