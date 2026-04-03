import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';
import StoryItem from './StoryItem';  

const StoriesSection = ({ stories, onAddStory, onStoryPress }) => {
  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <StoryItem user={{ name: 'Add Story', avatar: stories[0]?.avatar }} isAddStory={true} onPress={onAddStory} />
        {stories.map((story, index) => (
          <StoryItem key={index} user={story} onPress={() => onStoryPress(story)} />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginBottom: 10,
  },
  scrollContent: {
    paddingHorizontal: 8,
  },
});

export default StoriesSection;