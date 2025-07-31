import React from 'react';
import { Image, Text, View } from 'react-native';

import { IItem } from '../../types';

import styles from './styles';

type TProps = {
  item: IItem;
};

export const CourseItem = React.memo(function CourseItem({ item }: TProps) {
  return (
    <View style={styles.container}>
      <View style={[styles.imageContainer, { backgroundColor: item.bgColor }]}>
        <Image style={styles.image} source={{ uri: item.image }} />
      </View>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>{item.name}</Text>
      </View>
    </View>
  );
});
