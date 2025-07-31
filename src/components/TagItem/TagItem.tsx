import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

import styles from './styles';

type TProps = {
  onPress: () => any;
  item: string;
  isSelected: boolean;
};

export const TagItem = React.memo(function TagItem({
  item,
  isSelected,
  onPress,
}: TProps) {
  return (
    <TouchableOpacity
      style={[styles.container, isSelected && styles.containerSelected]}
      onPress={onPress}>
      <Text style={[styles.title, isSelected && styles.titleSelected]}>
        {item}
      </Text>
    </TouchableOpacity>
  );
});
