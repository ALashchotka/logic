import React from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CrossIcon } from '../../assets/svg';
import { TagItem } from '../../components';

import styles from './styles';

type TProps = {
  tags: string[];
  onTagPress: (tag: string) => void;
  selectedTag: string;
};

export function Tags({ tags, onTagPress, selectedTag }: TProps) {
  const insets = useSafeAreaInsets();

  const renderItem = ({ item }: { item: string }) => (
    <TagItem
      onPress={() => onTagPress(item)}
      item={item}
      isSelected={item === selectedTag}
    />
  );

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { paddingTop: Math.max(insets.top, 24) }]}>
        Выбор темы
      </Text>

      <FlatList
        style={styles.content}
        contentContainerStyle={[
          styles.contentContainer,
          { paddingBottom: insets.bottom + 18 },
        ]}
        data={tags}
        renderItem={renderItem}
      />

      <TouchableOpacity
        style={[
          styles.closeButton,
          { right: insets.right + 24, top: insets.top + 24 },
        ]}
        hitSlop={20}
        onPress={() => onTagPress(selectedTag)}>
        <CrossIcon />
      </TouchableOpacity>
    </View>
  );
}
