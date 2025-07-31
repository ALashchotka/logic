import { useMemo } from 'react';

import { IItem } from '../types';

const DEFAULT_TAG = 'Все темы';

export function useTags(items: IItem[] | null) {
  const tags = useMemo(() => {
    if (!items) {
      return [DEFAULT_TAG];
    }

    return [DEFAULT_TAG, ...new Set(items.flatMap(item => item.tags))];
  }, [items]);

  return tags;
}
