// JournalForm component - Reusable for Create and Edit

import { useState, useEffect } from 'react';
import { Journal, JournalFormData } from '@/types/journal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Available mood options
const MOOD_OPTIONS = ['Happy', 'Sad', 'Excited', 'Calm', 'Anxious', 'Grateful', 'Tired'];

interface JournalFormProps {
  // Journal to edit (null for create mode)
  editingJournal: Journal | null;
  // Callback when form is submitted
  onSubmit: (data: JournalFormData) => Promise<void>;
  // Callback to cancel editing
  onCancel: () => void;
  // Loading state
  isLoading: boolean;
}

const JournalForm = ({ editingJournal, onSubmit, onCancel, isLoading }: JournalFormProps) => {
  // Form state - controlled inputs
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState('');
  const [errors, setErrors] = useState<{ title?: string; content?: string; mood?: string }>({});

  // Populate form when editing
  useEffect(() => {
    if (editingJournal) {
      setTitle(editingJournal.title);
      setContent(editingJournal.content);
      setMood(editingJournal.mood);
    } else {
      // Reset form for create mode
      setTitle('');
      setContent('');
      setMood('');
    }
    setErrors({});
  }, [editingJournal]);

  // Validate form fields
  const validateForm = (): boolean => {
    const newErrors: { title?: string; content?: string; mood?: string } = {};
    
    if (!title.trim()) {
      newErrors.title = 'Title is required';
    } else if (title.length > 100) {
      newErrors.title = 'Title must be less than 100 characters';
    }
    
    if (!content.trim()) {
      newErrors.content = 'Content is required';
    } else if (content.length > 5000) {
      newErrors.content = 'Content must be less than 5000 characters';
    }
    
    if (!mood) {
      newErrors.mood = 'Please select a mood';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    await onSubmit({
      title: title.trim(),
      content: content.trim(),
      mood,
    });

    // Reset form after successful create (not edit)
    if (!editingJournal) {
      setTitle('');
      setContent('');
      setMood('');
    }
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>{editingJournal ? 'Edit Journal Entry' : 'Create New Journal Entry'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title Input */}
          <div>
            <Input
              type="text"
              placeholder="Journal Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={isLoading}
              className={errors.title ? 'border-destructive' : ''}
            />
            {errors.title && <p className="text-sm text-destructive mt-1">{errors.title}</p>}
          </div>

          {/* Mood Select */}
          <div>
            <Select value={mood} onValueChange={setMood} disabled={isLoading}>
              <SelectTrigger className={errors.mood ? 'border-destructive' : ''}>
                <SelectValue placeholder="Select your mood" />
              </SelectTrigger>
              <SelectContent>
                {MOOD_OPTIONS.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.mood && <p className="text-sm text-destructive mt-1">{errors.mood}</p>}
          </div>

          {/* Content Textarea */}
          <div>
            <Textarea
              placeholder="Write your journal entry..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={5}
              disabled={isLoading}
              className={errors.content ? 'border-destructive' : ''}
            />
            {errors.content && <p className="text-sm text-destructive mt-1">{errors.content}</p>}
          </div>

          {/* Form Buttons */}
          <div className="flex gap-2">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Saving...' : editingJournal ? 'Update Entry' : 'Create Entry'}
            </Button>
            {editingJournal && (
              <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default JournalForm;
