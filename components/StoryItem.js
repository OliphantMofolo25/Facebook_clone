import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { COLORS } from '../theme/colors';
import Avatar from './Avatar';  

const StoryItem = ({ user, onPress, isAddStory = false }) => {
  if (isAddStory) {
    return (
      <TouchableOpacity style={styles.storyContainer} onPress={onPress}>
        <View style={styles.addStoryAvatar}>
          <Avatar source={user.avatar} size={65} />
          <View style={styles.addIconContainer}>
            <Text style={styles.addIcon}>+</Text>
          </View>
        </View>
        <Text style={styles.storyName} numberOfLines={1}>
          {user.name}
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={styles.storyContainer} onPress={onPress}>
      <ImageBackground source={user.storyImage} style={styles.storyBackground} imageStyle={styles.storyImage}>
        <View style={styles.storyAvatarContainer}>
          <Avatar source={user.avatar} size={40} showBorder={true} />
        </View>
      </ImageBackground>
      <Text style={styles.storyName} numberOfLines={1}>
        {user.name}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  storyContainer: {
    alignItems: 'center',
    marginHorizontal: 6,
    width: 75,
  },
  storyBackground: {
    width: 75,
    height: 110,
    borderRadius: 18,
    overflow: 'hidden',
    justifyContent: 'flex-start',
    paddingTop: 8,
  },
  storyImage: {
    borderRadius: 18,
  },
  storyAvatarContainer: {
    alignSelf: 'center',
  },
  storyName: {
    fontSize: 12,
    color: COLORS.textPrimary,
    marginTop: 6,
    textAlign: 'center',
  },
  addStoryAvatar: {
    position: 'relative',
  },
  addIconContainer: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    backgroundColor: COLORS.primary,
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.surface,
  },
  addIcon: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default StoryItem;