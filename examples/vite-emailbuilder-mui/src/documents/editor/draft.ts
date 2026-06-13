import { TEditorConfiguration } from './core';

const DRAFT_KEY = 'emailbuilder-js-draft';

export function saveDraft(document: TEditorConfiguration) {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(document));
  } catch (e) {
    console.warn('Failed to save draft:', e);
  }
}

export function loadDraft(): TEditorConfiguration | null {
  try {
    const stored = localStorage.getItem(DRAFT_KEY);
    if (!stored) return null;
    return JSON.parse(stored);
  } catch (e) {
    console.warn('Failed to load draft:', e);
    return null;
  }
}

export function clearDraft() {
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch (e) {
    console.warn('Failed to clear draft:', e);
  }
}

export function hasDraft(): boolean {
  try {
    return localStorage.getItem(DRAFT_KEY) !== null;
  } catch {
    return false;
  }
}
