import { create } from 'zustand';
import type { FilterState } from '../types/perfume';

interface FilterStore extends FilterState {
  setSearch: (v: string) => void;
  setBrand: (v: string) => void;
  setStatus: (v: string) => void;
  setGender: (v: string) => void;
  setFamily: (v: string) => void;
  setUse: (v: string) => void;
  setBranch: (v: string) => void;
  reset: () => void;
}

export const defaults: FilterState = {
  search: '',
  brand: 'Todas',
  status: 'Todos',
  gender: 'Todos',
  family: 'Todas',
  use: 'Todos',
  branch: 'Todas',
};

export const useFilterStore = create<FilterStore>((set) => ({
  ...defaults,
  setSearch: (v) => set({ search: v }),
  setBrand: (v) => set({ brand: v }),
  setStatus: (v) => set({ status: v }),
  setGender: (v) => set({ gender: v }),
  setFamily: (v) => set({ family: v }),
  setUse: (v) => set({ use: v }),
  setBranch: (v) => set({ branch: v }),
  reset: () => set(defaults),
}));

export const useHasActiveFilters = () =>
  useFilterStore(
    (s) =>
      s.search !== defaults.search ||
      s.brand !== defaults.brand ||
      s.status !== defaults.status ||
      s.gender !== defaults.gender ||
      s.family !== defaults.family ||
      s.use !== defaults.use ||
      s.branch !== defaults.branch
  );

const getActiveFilterSummary = (s: FilterState): string => {
  const parts: string[] = [];
  if (s.search !== defaults.search) parts.push(s.search);
  if (s.brand !== defaults.brand) parts.push(s.brand);
  if (s.status !== defaults.status) parts.push(s.status);
  if (s.gender !== defaults.gender) parts.push(s.gender);
  if (s.family !== defaults.family) parts.push(s.family);
  if (s.use !== defaults.use) parts.push(s.use);
  if (s.branch !== defaults.branch) parts.push(s.branch);
  return parts.join(', ');
};

export const useActiveFilterSummary = () => useFilterStore(getActiveFilterSummary);
