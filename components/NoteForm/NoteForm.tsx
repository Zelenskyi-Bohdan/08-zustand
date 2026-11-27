'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { createNote } from '@/lib/api'; 
import css from './NoteForm.module.css';
import type { CreateNoteData } from '@/lib/api'; 

const initialValues: CreateNoteData = {
    title: '',
    content: '',
    tag: 'Todo',
};

export default function NoteForm() {
    const queryClient = useQueryClient();
    const router = useRouter();

    const createMutation = useMutation({
        mutationFn: createNote,

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['notes'],
            });
        },
    });

    return (
            <form>
                <div className={css.formGroup}>
                    <label htmlFor="title">Title</label>
                    <input id="title" type="text" name="title" className={css.input} />
                </div>

                <div className={css.formGroup}>
                    <label htmlFor="content">Content</label>
                    <textarea
                    id="content"
                    name="content"
                    rows={8}
                    className={css.textarea}
                    />
                </div>

                <div className={css.formGroup}>
                    <label htmlFor="tag">Tag</label>
                    <select id="tag" name="tag" className={css.select}>
                    <option value="Todo">Todo</option>
                    <option value="Work">Work</option>
                    <option value="Personal">Personal</option>
                    <option value="Meeting">Meeting</option>
                    <option value="Shopping">Shopping</option>
                    </select>
                </div>

                {createMutation.isError && (
                    <p className={css.error}>
                        Failed to create note. Please try again.
                    </p>
                )}

                <div className={css.actions}>
                    <button type="button" className={css.cancelButton} onClick={() => router.back()}>
                    Cancel
                    </button>
                    <button
                    type="submit"
                    className={css.submitButton}
                    disabled={createMutation.isPending}
                    >
                        {createMutation.isPending ? 'Creating...' : 'Create note'}
                    </button>
                </div>
            </form>
          )}