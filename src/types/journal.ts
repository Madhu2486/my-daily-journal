// Type definitions for Journal entries

export interface Journal {
  _id: string;
  title: string;
  content: string;
  mood: string;
  createdAt: string;
  updatedAt?: string;
}

export interface JournalFormData {
  title: string;
  content: string;
  mood: string;
}
