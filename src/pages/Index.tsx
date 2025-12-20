// Main Journal App page - Manages state and CRUD operations

import { useState, useEffect, useCallback } from 'react';
import { Journal, JournalFormData } from '@/types/journal';
import { getAllJournals, createJournal, updateJournal, deleteJournal } from '@/services/api';
import JournalForm from '@/components/journal/JournalForm';
import JournalList from '@/components/journal/JournalList';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  // State for journals list
  const [journals, setJournals] = useState<Journal[]>([]);
  // Loading state for initial fetch
  const [isLoading, setIsLoading] = useState(true);
  // Loading state for form submission
  const [isSubmitting, setIsSubmitting] = useState(false);
  // Error state
  const [error, setError] = useState<string | null>(null);
  // Currently editing journal (null = create mode)
  const [editingJournal, setEditingJournal] = useState<Journal | null>(null);
  // Track which journal is being deleted
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const { toast } = useToast();

  // Fetch all journals on component mount
  const fetchJournals = useCallback(async () => {
    try {
      setError(null);
      const data = await getAllJournals();
      // Sort by date (latest first)
      const sorted = data.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setJournals(sorted);
    } catch (err) {
      setError('Failed to load journals. Please try again.');
      toast({
        title: 'Error',
        description: 'Failed to load journals',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchJournals();
  }, [fetchJournals]);

  // Handle form submission (create or update)
  const handleSubmit = async (data: JournalFormData) => {
    setIsSubmitting(true);
    try {
      if (editingJournal) {
        // Update existing journal
        await updateJournal(editingJournal._id, data);
        toast({
          title: 'Success',
          description: 'Journal entry updated successfully',
        });
        setEditingJournal(null);
      } else {
        // Create new journal
        await createJournal(data);
        toast({
          title: 'Success',
          description: 'Journal entry created successfully',
        });
      }
      // Refresh the list
      await fetchJournals();
    } catch (err) {
      toast({
        title: 'Error',
        description: editingJournal ? 'Failed to update journal' : 'Failed to create journal',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle edit button click
  const handleEdit = (journal: Journal) => {
    setEditingJournal(journal);
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle cancel edit
  const handleCancel = () => {
    setEditingJournal(null);
  };

  // Handle delete
  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await deleteJournal(id);
      toast({
        title: 'Success',
        description: 'Journal entry deleted successfully',
      });
      // Refresh the list
      await fetchJournals();
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to delete journal',
        variant: 'destructive',
      });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-3xl mx-auto py-8 px-4">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-2">Daily Journal</h1>
          <p className="text-muted-foreground">Capture your thoughts and feelings</p>
        </header>

        {/* Journal Form */}
        <JournalForm
          editingJournal={editingJournal}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={isSubmitting}
        />

        {/* Error State */}
        {error && (
          <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {/* Loading State */}
        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading journals...</p>
          </div>
        ) : (
          /* Journal List */
          <JournalList
            journals={journals}
            onEdit={handleEdit}
            onDelete={handleDelete}
            deletingId={deletingId}
          />
        )}
      </div>
    </div>
  );
};

export default Index;
