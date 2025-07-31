import { useState, useMemo } from 'react';

import { useCourses } from './useCourses';
import { useTags } from './useTags';

const DEFAULT_TAG = 'Все темы';

export function useData() {
  const { data, isLoading } = useCourses();
  const tags = useTags(data);

  const [selectedTag, setSelectedTag] = useState<string>(DEFAULT_TAG);

  const filteredItems = useMemo(() => {
    if (!data) {
      return [];
    }

    if (!selectedTag || selectedTag === DEFAULT_TAG) {
      return data;
    }

    return data.filter(item => item.tags.includes(selectedTag));
  }, [data, selectedTag]);

  return {
    items: filteredItems,
    isLoading,
    selectedTag,
    setSelectedTag,
    tags,
  };
}
