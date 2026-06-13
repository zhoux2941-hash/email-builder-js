import { create } from 'zustand';

import getConfiguration from '../../getConfiguration';
import { clearDraft, loadDraft, normalizeHash, saveDraft } from '../../utils/draftStorage';

import { TEditorConfiguration } from './core';

type TValue = {
  document: TEditorConfiguration;

  selectedBlockId: string | null;
  selectedSidebarTab: 'block-configuration' | 'styles';
  selectedMainTab: 'editor' | 'preview' | 'json' | 'html';
  selectedScreenSize: 'desktop' | 'mobile';

  inspectorDrawerOpen: boolean;
  samplesDrawerOpen: boolean;

  draftStatus: 'restored' | 'available' | 'none';
  draftSavedAt: number | null;
  hasDraft: boolean;
};

function getInitialState(): TValue {
  const base: Omit<TValue, 'document' | 'draftStatus' | 'draftSavedAt' | 'hasDraft'> = {
    selectedBlockId: null,
    selectedSidebarTab: 'styles',
    selectedMainTab: 'editor',
    selectedScreenSize: 'desktop',
    inspectorDrawerOpen: true,
    samplesDrawerOpen: true,
  };

  const hash = window.location.hash;
  const draft = loadDraft();

  // Rule 1: the saved draft belongs to the workspace we're loading -> restore it.
  if (draft && draft.key === normalizeHash(hash)) {
    return { ...base, document: draft.document, draftStatus: 'restored', draftSavedAt: draft.savedAt, hasDraft: true };
  }
  // Rule 2: an explicit/other source is in the URL -> it wins on screen; the draft is only offered.
  if (draft) {
    return { ...base, document: getConfiguration(hash), draftStatus: 'available', draftSavedAt: draft.savedAt, hasDraft: true };
  }
  // Rule 3: nothing saved -> load from the hash as usual.
  return { ...base, document: getConfiguration(hash), draftStatus: 'none', draftSavedAt: null, hasDraft: false };
}

const editorStateStore = create<TValue>(() => getInitialState());

// When true, the next document change is a programmatic load (a discard/restore reload) and must NOT
// be persisted as a draft. The flag is consumed synchronously by the subscription below.
let suppressNextSave = false;
let saveTimer: ReturnType<typeof setTimeout> | undefined;

// Autosave: persist the working document (debounced) whenever it changes, tagged with the current
// source key. Captures both setDocument edits and resetDocument structural edits (TuneMenu/import).
editorStateStore.subscribe((state, prevState) => {
  if (state.document === prevState.document) {
    return;
  }
  if (suppressNextSave) {
    suppressNextSave = false;
    return;
  }
  const { document } = state;
  if (saveTimer) {
    clearTimeout(saveTimer);
  }
  saveTimer = setTimeout(() => {
    saveDraft(normalizeHash(window.location.hash), document);
  }, 500);
  if (!editorStateStore.getState().hasDraft) {
    editorStateStore.setState({ hasDraft: true });
  }
});

// Cancels a debounced autosave that an earlier edit may have queued, so a discard/reset/restore can't
// be silently undone by a stale save firing a moment later.
function cancelPendingSave() {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = undefined;
  }
}

export function useDocument() {
  return editorStateStore((s) => s.document);
}

export function useSelectedBlockId() {
  return editorStateStore((s) => s.selectedBlockId);
}

export function useSelectedScreenSize() {
  return editorStateStore((s) => s.selectedScreenSize);
}

export function useSelectedMainTab() {
  return editorStateStore((s) => s.selectedMainTab);
}

export function setSelectedMainTab(selectedMainTab: TValue['selectedMainTab']) {
  return editorStateStore.setState({ selectedMainTab });
}

export function useSelectedSidebarTab() {
  return editorStateStore((s) => s.selectedSidebarTab);
}

export function useInspectorDrawerOpen() {
  return editorStateStore((s) => s.inspectorDrawerOpen);
}

export function useSamplesDrawerOpen() {
  return editorStateStore((s) => s.samplesDrawerOpen);
}

export function setSelectedBlockId(selectedBlockId: TValue['selectedBlockId']) {
  const selectedSidebarTab = selectedBlockId === null ? 'styles' : 'block-configuration';
  const options: Partial<TValue> = {};
  if (selectedBlockId !== null) {
    options.inspectorDrawerOpen = true;
  }
  return editorStateStore.setState({
    selectedBlockId,
    selectedSidebarTab,
    ...options,
  });
}

export function setSidebarTab(selectedSidebarTab: TValue['selectedSidebarTab']) {
  return editorStateStore.setState({ selectedSidebarTab });
}

export function resetDocument(document: TValue['document']) {
  return editorStateStore.setState({
    document,
    selectedSidebarTab: 'styles',
    selectedBlockId: null,
  });
}

export function setDocument(document: TValue['document']) {
  const originalDocument = editorStateStore.getState().document;
  return editorStateStore.setState({
    document: {
      ...originalDocument,
      ...document,
    },
  });
}

export function toggleInspectorDrawerOpen() {
  const inspectorDrawerOpen = !editorStateStore.getState().inspectorDrawerOpen;
  return editorStateStore.setState({ inspectorDrawerOpen });
}

export function toggleSamplesDrawerOpen() {
  const samplesDrawerOpen = !editorStateStore.getState().samplesDrawerOpen;
  return editorStateStore.setState({ samplesDrawerOpen });
}

export function setSelectedScreenSize(selectedScreenSize: TValue['selectedScreenSize']) {
  return editorStateStore.setState({ selectedScreenSize });
}

export function useDraftStatus() {
  return editorStateStore((s) => s.draftStatus);
}

export function useDraftSavedAt() {
  return editorStateStore((s) => s.draftSavedAt);
}

export function useHasDraft() {
  return editorStateStore((s) => s.hasDraft);
}

// Hides the draft banner without touching the stored draft. The autosaved copy stays around and the
// toolbar "Discard saved draft" entry remains available.
export function dismissDraftBanner() {
  editorStateStore.setState({ draftStatus: 'none' });
}

// Clears the stored draft but leaves the current on-screen document untouched. Backs the toolbar
// "Discard saved draft" button and the banner "Discard" action in the available-draft case.
export function discardDraft() {
  cancelPendingSave();
  clearDraft();
  editorStateStore.setState({ draftStatus: 'none', draftSavedAt: null, hasDraft: false });
}

// Restored-draft case: drop the draft and reload the original template the current hash points to.
// Suppresses the autosave the reload would otherwise trigger so the draft doesn't immediately return.
export function resetToOriginal() {
  cancelPendingSave();
  clearDraft();
  suppressNextSave = true;
  resetDocument(getConfiguration(window.location.hash));
  editorStateStore.setState({ draftStatus: 'none', draftSavedAt: null, hasDraft: false });
}

// Available-draft case: opt in to loading the saved draft, aligning the hash to the draft's source
// so subsequent autosaves keep matching it.
export function restoreAvailableDraft() {
  const draft = loadDraft();
  if (!draft) {
    editorStateStore.setState({ draftStatus: 'none', draftSavedAt: null, hasDraft: false });
    return;
  }
  cancelPendingSave();
  suppressNextSave = true;
  if (normalizeHash(window.location.hash) !== draft.key) {
    window.location.hash = draft.key;
  }
  resetDocument(draft.document);
  editorStateStore.setState({ draftStatus: 'none', draftSavedAt: draft.savedAt, hasDraft: true });
}
