import { create } from 'zustand';

type ViewMode = 'grid' | 'list';

type ReviewViewStore = {
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
};

export const useReviewViewStore = create<ReviewViewStore>()(
  (set) => ({
    mode: 'grid',
    setMode: (mode) => set({ mode }),
  }),
);