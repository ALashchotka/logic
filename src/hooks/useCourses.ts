import { useState, useEffect, useCallback } from 'react';

import { IItem } from '../types';

export function useCourses() {
  const [data, setData] = useState<IItem[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);

      const response = await fetch('https://logiclike.com/docs/courses.json');

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const jsonData = await response.json();

      setData(jsonData);
    } catch (err) {
      setData(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, isLoading };
}
