import React, { useState } from 'react';
import { View, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../theme/colors';
import StoriesSection from '../components/StoriesSection';
import PostCard from '../components/PostCard';

const HomeScreen = ({ navigation }) => {
  const [refreshing, setRefreshing] = useState(false);
  
  const [stories] = useState([
    { 
      id: '1', 
      name: 'Your Story', 
      initials: 'MM',
      storyImage: null
    },
    { 
      id: '2', 
      name: 'Bizzy Mejaro', 
      initials: 'BM',
      storyImage: null
    },
    { 
      id: '3', 
      name: 'Kaytor Matooane', 
      initials: 'KM',
      storyImage: null
    },
    { 
      id: '4', 
      name: 'Thaabe Jr', 
      initials: 'TJ',
      storyImage: null
    },
    { 
      id: '5', 
      name: 'Tinah Mokwenah', 
      initials: 'TM',
      storyImage: null
    },
    { 
      id: '6', 
      name: 'Limkokwing University', 
      initials: 'LU',
      storyImage: null
    },
  ]);

  const [posts] = useState([
    {
      id: '1',
      user: { 
        name: 'Molefe Mofolo', 
        username: '@molefe.mofolo', 
        initials: 'MM'
      },
      content: 'Just finished my React Native assignment! The app is coming together beautifully. #MobileDev #SoftwareEngineering',
      image: null,
      likes: 45,
      comments: 12,
      shares: 5,
      isLiked: false,
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '2',
      user: { 
        name: 'Bizzy Mejaro', 
        username: '@bizzy.mejaro', 
        initials: 'BM'
      },
      content: 'Cricket Player, National Team Lesotho 💪',
      image: null,
      likes: 89,
      comments: 23,
      shares: 8,
      isLiked: true,
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '3',
      user: { 
        name: 'Botha-Bothe High School', 
        username: '@bothabothehigh', 
        initials: 'BH'
      },
      content: 'Pray work and Conquer',
      image: null,
      likes: 156,
      comments: 34,
      shares: 23,
      isLiked: false,
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '4',
      user: { 
        name: 'Kaytor Matooane', 
        username: '@kaytor.matooane', 
        initials: 'KM'
      },
      content: 'Ke tshepe ke thata ntho e thata ea Maputsoe',
      image: null,
      likes: 234,
      comments: 56,
      shares: 34,
      isLiked: false,
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '5',
      user: { 
        name: 'Limkokwing University', 
        username: '@limkokwing', 
        initials: 'LU'
      },
      content: 'Congratulations to our Software Engineering students on completing their semester projects! Keep innovating! 🚀',
      image: null,
      likes: 567,
      comments: 89,
      shares: 123,
      isLiked: true,
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ]);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  };

  const handleAddStory = () => {
    console.log('Add story');
  };

  const handleStoryPress = (story) => {
    console.log('Story:', story.name);
  };

  // Transform stories to match StoriesSection expected format
  const storiesForSection = stories.map(story => ({
    id: story.id,
    name: story.name,
    avatar: story.initials,
    storyImage: null
  }));

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostCard post={item} />}
        ListHeaderComponent={
          <StoriesSection 
            stories={storiesForSection} 
            onAddStory={handleAddStory} 
            onStoryPress={handleStoryPress} 
          />
        }
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh} 
            tintColor={COLORS.primary} 
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundDark,
  },
});

export default HomeScreen;