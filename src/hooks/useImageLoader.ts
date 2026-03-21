import { useState } from 'react';
import { loadImageFromUrl, loadImageFromFile } from '@/lib/image/loader';
import { validateImageFile } from '@/lib/image/validator';

export function useImageLoader() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadFromFile = async (file: File): Promise<string | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const validation = validateImageFile(file);
      if (!validation.valid) {
        throw new Error(validation.error);
      }
      return await loadImageFromFile(file);
    } catch (err: any) {
      setError(err.message || 'Nie udało się wczytać obrazka z pliku.');
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const loadFromUrl = async (url: string): Promise<string | null> => {
    setIsLoading(true);
    setError(null);
    try {
      return await loadImageFromUrl(url);
    } catch (err: any) {
      setError('Nie udało się wczytać obrazka z adresu (CORS).');
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return { isLoading, error, loadFromFile, loadFromUrl };
}
