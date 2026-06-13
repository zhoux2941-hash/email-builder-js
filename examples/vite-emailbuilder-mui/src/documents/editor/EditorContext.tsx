import { create } from 'zustand';

import getConfiguration from '../../getConfiguration';

import { TEditorConfiguration } from './core';
import { saveDraft, loadDraft, clearDraft, hasDraft } from './draft';

type TValue = {
  document: TEditorConfiguration;

  selectedBlockId: string | null;
  selectedSidebarTab: 'block-configuration' | 'styles';
  selectedMainTab: 'editor' | 'preview' | 'json' | 'html';
  selectedScreenSize: 'desktop' | 'mobile';

  inspectorDrawerOpen: boolean;
  samplesDrawerOpen: boolean;

  pendingDraftRestore: boolean;
};

// Determine initial state based on URL hash priority
function getInitialState(): { document: TEditorConfiguration; pendingDraftRestore: boolean } {
  const hash = window.location.hash;

  // Priority 1: Explicit sample or code links - load them, never show draft prompt
  if (hash.startsWith('#sample/') || hash.startsWith('#code/')) {
    return { document: getConfiguration(hash), pendingDraftRestore: false };
  }

  // Priority 2: Empty/unknown hash - load default, but check if draft exists to offer restore
  const hasExistingDraft = hasDraft();

  return { document: getConfiguration(hash), pendingDraftRestore: hasExistingDraft };
}

const { document: initialDocument, pendingDraftRestore } = getInitialState();

const editorStateStore = create<TValue>(() => ({
  document: initialDocument,
  selectedBlockId: null,
  selectedSidebarTab: 'styles',
  selectedMainTab: 'editor',
  selectedScreenSize: 'desktop',

  inspectorDrawerOpen: true,
  samplesDrawerOpen: true,

  pendingDraftRestore,
}));

// Auto-save draft on document changes (debounced)
let saveTimeout: ReturnType<typeof setTimeout> | null = null;
editorStateStore.subscribe((state, prevState) => {
  if (state.document !== prevState.document) {
    // Debounce saves to avoid excessive writes
    if (saveTimeout) clearTimeout(saveTimeout);
    saveTimeout = setTimeout(() => {
      saveDraft(state.document);
    }, 500);
  }
});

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

export function usePendingDraftRestore() {
  return editorStateStore((s) => s.pendingDraftRestore);
}

export function dismissDraftRestore() {
  // User chose to discard - clear the draft from storage, keep current document (default)
  clearDraft();
  return editorStateStore.setState({ pendingDraftRestore: false });
}

export function restoreDraft() {
  // User chose to restore - load draft from storage and apply it
  const draft = loadDraft();
  if (draft) {
    return editorStateStore.setState({
      document: draft,
      pendingDraftRestore: false,
    });
  }
  // If draft somehow doesn't load, just dismiss the prompt
  return editorStateStore.setState({ pendingDraftRestore: false });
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
  // Clear the draft when explicitly loading a new template (sample switch, import, etc.)
  clearDraft();
  return editorStateStore.setState({
    document,
    selectedSidebarTab: 'styles',
    selectedBlockId: null,
    pendingDraftRestore: false,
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
