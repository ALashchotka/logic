import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Modal, StatusBar } from 'react-native';

import { Main, Tags } from './screens';
import { useData } from './hooks';

export default function App() {
  const { items, isLoading, selectedTag, setSelectedTag, tags } = useData();

  const [isTagsModalVisible, setTagsModalVisible] = useState(false);

  const openTagsScreen = () => {
    setTagsModalVisible(true);
  };

  const onTagPress = (tag: string) => {
    setSelectedTag(tag);
    setTagsModalVisible(false);
  };

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle={isTagsModalVisible ? 'dark-content' : 'light-content'}
        backgroundColor="transparent"
        translucent
      />

      <Main
        isLoading={isLoading}
        items={items}
        selectedTag={selectedTag}
        onTagPress={openTagsScreen}
      />

      <Modal
        visible={isTagsModalVisible}
        animationType="slide"
        statusBarTranslucent
        supportedOrientations={[
          'landscape',
          'landscape-left',
          'landscape-right',
        ]}>
        <Tags tags={tags} onTagPress={onTagPress} selectedTag={selectedTag} />
      </Modal>
    </SafeAreaProvider>
  );
}
