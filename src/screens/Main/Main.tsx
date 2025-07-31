import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ChevronIcon } from '../../assets/svg';
import { CourseItem } from '../../components';
import { IItem } from '../../types';

import styles from './styles';

type TProps = {
  isLoading: boolean;
  items: IItem[] | null;
  selectedTag: string;
  onTagPress: () => void;
};

export function Main({ isLoading, items, selectedTag, onTagPress }: TProps) {
  const insets = useSafeAreaInsets();

  const keyExtractor = (item: IItem) => `course_${item.id}`;

  const renderItem = ({ item }: { item: IItem }) => <CourseItem item={item} />;

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator color="#FFFFFF" size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList // or FlashList for large lists
        key={`main_courses_list_${selectedTag}`}
        contentContainerStyle={[
          styles.contentContainer,
          { paddingHorizontal: Math.max(insets.left, insets.right, 24) },
        ]}
        data={items}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        horizontal
      />

      <TouchableOpacity style={styles.tagContainer} onPress={onTagPress}>
        <Text style={styles.tag}>{selectedTag}</Text>
        <ChevronIcon />
      </TouchableOpacity>
    </View>
  );
}
