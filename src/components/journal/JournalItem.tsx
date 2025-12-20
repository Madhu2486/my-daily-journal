// JournalItem component - Displays a single journal entry card

import { Journal } from '@/types/journal';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Pencil, Trash2 } from 'lucide-react';

interface JournalItemProps {
  journal: Journal;
  onEdit: (journal: Journal) => void;
  onDelete: (id: string) => void;
  isDeleting: boolean;
}

// Get badge color based on mood
const getMoodVariant = (mood: string): "default" | "secondary" | "destructive" | "outline" => {
  switch (mood.toLowerCase()) {
    case 'happy':
    case 'excited':
    case 'grateful':
      return 'default';
    case 'calm':
      return 'secondary';
    case 'sad':
    case 'anxious':
      return 'destructive';
    default:
      return 'outline';
  }
};

// Format date for display
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const JournalItem = ({ journal, onEdit, onDelete, isDeleting }: JournalItemProps) => {
  // Handle delete with confirmation
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this journal entry?')) {
      onDelete(journal._id);
    }
  };

  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start gap-2">
          <div className="flex-1">
            <CardTitle className="text-lg">{journal.title}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              {formatDate(journal.createdAt)}
            </p>
          </div>
          <Badge variant={getMoodVariant(journal.mood)}>{journal.mood}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        {/* Journal content with line breaks preserved */}
        <p className="text-foreground whitespace-pre-wrap mb-4">{journal.content}</p>
        
        {/* Action buttons */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(journal)}
            disabled={isDeleting}
          >
            <Pencil className="h-4 w-4 mr-1" />
            Edit
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            <Trash2 className="h-4 w-4 mr-1" />
            {isDeleting ? 'Deleting...' : 'Delete'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default JournalItem;
