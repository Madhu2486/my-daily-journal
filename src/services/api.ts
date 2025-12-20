// API service for journal CRUD operations

import { Journal, JournalFormData } from '@/types/journal';

const BASE_URL = 'https://project-ozb2.onrender.com/api/journals';

// Get all journals
export const getAllJournals = async (): Promise<Journal[]> => {
  const response = await fetch(BASE_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch journals');
  }
  return response.json();
};

// Get single journal by ID
export const getJournalById = async (id: string): Promise<Journal> => {
  const response = await fetch(`${BASE_URL}/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch journal');
  }
  return response.json();
};

// Create new journal
export const createJournal = async (data: JournalFormData): Promise<Journal> => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error('Failed to create journal');
  }
  return response.json();
};

// Update existing journal
export const updateJournal = async (id: string, data: JournalFormData): Promise<Journal> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error('Failed to update journal');
  }
  return response.json();
};

// Delete journal
export const deleteJournal = async (id: string): Promise<void> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete journal');
  }
};
