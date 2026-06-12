import { create } from 'zustand';

interface AppState {
  selectedAppId: string;
  selectedNodeId: string | null;
  isMobilePanelOpen: boolean;
  activeInspectorTab: 'config' | 'runtime';
  isErrorSimulated: boolean;

  setSelectedAppId: (id: string) => void;
  setSelectedNodeId: (id: string | null) => void;
  setMobilePanelOpen: (open: boolean) => void;
  setActiveInspectorTab: (tab: 'config' | 'runtime') => void;
  setErrorSimulated: (simulated: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  selectedAppId: 'supertokens-golang',
  selectedNodeId: null,
  isMobilePanelOpen: false,
  activeInspectorTab: 'config',
  isErrorSimulated: false,

  setSelectedAppId: (id) => set({ 
    selectedAppId: id, 
    selectedNodeId: null, // Reset node selection when changing apps
    isMobilePanelOpen: false 
  }),
  setSelectedNodeId: (id) => set({ selectedNodeId: id }),
  setMobilePanelOpen: (open) => set({ isMobilePanelOpen: open }),
  setActiveInspectorTab: (tab) => set({ activeInspectorTab: tab }),
  setErrorSimulated: (simulated) => set({ isErrorSimulated: simulated }),
}));
