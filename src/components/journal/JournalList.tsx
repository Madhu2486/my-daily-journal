// JournalList component - Displays all journal entries

import { Journal } from '@/types/journal';
import JournalItem from './JournalItem';

interface JournalListProps {
  journals: Journal[];
  onEdit: (journal: Journal) => void;
  onDelete: (id: string) => void;
  deletingId: string | null;
}

const JournalList = ({ journals, onEdit, onDelete, deletingId }: JournalListProps) => {
  // Show message if no journals
  if (journals.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">No journal entries yet.</p>
        <p className="text-muted-foreground">Create your first entry above!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Your Journal Entries ({journals.length})</h2>
      <div className="grid gap-4">
        {journals.map((journal) => (
          <JournalItem
            key={journal._id}
            journal={journal}
            onEdit={onEdit}
            onDelete={onDelete}
            isDeleting={deletingId === journal._id}
          />
        ))}
      </div>
    </div>
  );
};

export default JournalList;
