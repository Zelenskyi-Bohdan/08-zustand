import { create } from 'zustand';
import type { CreateNoteData } from '@/lib/api'; 

type NoteStore = {
    draft: CreateNoteData;
    setDraft: (note: Partial<CreateNoteData>) => void;
    clearDraft: () => void;
};

const initialDraft: CreateNoteData = {
    title: '',
    content: '',
    tag: 'Todo',
};

export const useNoteStore = create<NoteStore>()((set) => ({
    draft: initialDraft,
    setDraft: (note) => set ((state) => ({draft: {...state.draft, ...note}})),
    clearDraft: () => set(() => ({draft: initialDraft}))
}));