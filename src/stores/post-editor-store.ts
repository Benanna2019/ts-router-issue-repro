import { create } from "zustand";

export type DraftState = {
  title: string;
  text: string;
  slug: string;
  excerpt: string;
};

interface PostEditorState {
  draftState: DraftState;
  setDraftState: (
    draftState: DraftState | ((prev: DraftState) => DraftState)
  ) => void;
  existingPost: any;
  setExistingPost: (post: any) => void;
  sidebarIsOpen: boolean;
  setSidebarIsOpen: (isOpen: boolean) => void;
  isPreviewing: boolean;
  setIsPreviewing: (isPreviewing: boolean) => void;
  isAvailable: boolean;
  setIsAvailable: (isAvailable: boolean) => void;
}

const defaultDraftState: DraftState = {
  title: "",
  text: "",
  slug: "",
  excerpt: "",
};

export const usePostEditorStore = create<PostEditorState>((set, get) => ({
  draftState: defaultDraftState,
  setDraftState: (draftState) =>
    set((state) => ({
      draftState:
        typeof draftState === "function"
          ? draftState(state.draftState)
          : draftState,
    })),
  existingPost: null,
  setExistingPost: (post) => set({ existingPost: post }),
  sidebarIsOpen: false,
  setSidebarIsOpen: (isOpen) => set({ sidebarIsOpen: isOpen }),
  isPreviewing: false,
  setIsPreviewing: (isPreviewing) => set({ isPreviewing }),
  isAvailable: true,
  setIsAvailable: (isAvailable) => set({ isAvailable }),
}));

// Helper function to reset draft state
export const resetDraftState = () => {
  usePostEditorStore.getState().setDraftState(defaultDraftState);
};

// Helper function to update specific draft fields
export const updateDraftField = (field: keyof DraftState, value: string) => {
  usePostEditorStore.getState().setDraftState((prev) => ({
    ...prev,
    [field]: value,
  }));
};
