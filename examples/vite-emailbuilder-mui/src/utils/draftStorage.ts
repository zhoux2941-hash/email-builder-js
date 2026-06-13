/**
 * Local draft persistence for the playground (this example app only).
 *
 * A "draft" is the user's current working template, auto-saved to localStorage so a page refresh
 * doesn't lose their work. There is exactly ONE stored draft, tagged with a "source key" — the
 * normalized URL hash it was last edited under — so we can tell whether the current page actually
 * "owns" that draft.
 *
 * Priority rules (resolved in EditorContext.getInitialState on page load):
 *   1. draft.key === normalizeHash(location.hash) -> restore draft.document. This is a refresh of the
 *      same workspace (empty canvas, a #sample/... or a #code/... shared link).
 *   2. a draft exists but its key differs         -> the explicit link wins on screen; the draft is
 *      kept and merely OFFERED (never auto-applied), so an explicit #sample/#code link is never
 *      silently clobbered by stale local content.
 *   3. no draft                                   -> load from the hash as usual.
 *
 * Because the key includes the full hash, two different #code/... links have different keys, so
 * opening link B can never restore a draft that was made while editing link A.
 */
import { EditorConfigurationSchema, TEditorConfiguration } from '../documents/editor/core';

const STORAGE_KEY = 'emailbuilder:draft:v1';

export type TDraft = {
  key: string;
  document: TEditorConfiguration;
  savedAt: number;
};

/** Canonical identity of a workspace. The empty workspace ('' and '#') collapses to ''. */
export function normalizeHash(hash: string): string {
  if (hash === '' || hash === '#') {
    return '';
  }
  return hash;
}

function isValidDocument(document: unknown): document is TEditorConfiguration {
  const parsed = EditorConfigurationSchema.safeParse(document);
  return parsed.success && Boolean(parsed.data.root);
}

/** Reads and validates the stored draft. Returns null if absent, unparseable, or schema-invalid. */
export function loadDraft(): TDraft | null {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
  if (!raw) {
    return null;
  }
  try {
    const parsed = JSON.parse(raw);
    if (
      parsed === null ||
      typeof parsed !== 'object' ||
      typeof parsed.key !== 'string' ||
      typeof parsed.savedAt !== 'number' ||
      !isValidDocument(parsed.document)
    ) {
      return null;
    }
    return { key: parsed.key, document: parsed.document, savedAt: parsed.savedAt };
  } catch {
    return null;
  }
}

export function saveDraft(key: string, document: TEditorConfiguration): void {
  try {
    const draft: TDraft = { key, document, savedAt: Date.now() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Best-effort: ignore quota / private-mode write failures.
  }
}

/** Re-points the existing draft at a new source key without changing its document (used by Share). */
export function retagDraft(newKey: string): void {
  const draft = loadDraft();
  if (!draft) {
    return;
  }
  saveDraft(newKey, draft.document);
}

export function clearDraft(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore.
  }
}
