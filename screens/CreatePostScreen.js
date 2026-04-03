import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

const CreatePostScreen = ({ navigation }) => {
  const [postContent, setPostContent] = useState('');

  const handlePost = () => {
    if (postContent.trim()) {
      Alert.alert('Success', 'Your post has been shared!');
      navigation.goBack();
    } else {
      Alert.alert('Error', 'Please add some content');
    }
  };

  const handleAddPhoto = () => Alert.alert('Add Photo', 'Photo picker would open here');
  const handleAddVideo = () => Alert.alert('Add Video', 'Video picker would open here');
  const handleTagFriends = () => Alert.alert('Tag Friends', 'Tag friends feature');
  const handleAddLocation = () => Alert.alert('Add Location', 'Location picker');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.cancelButton}>Cancel</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create Post</Text>
        <TouchableOpacity onPress={handlePost}>
          <Text style={styles.postButton}>Post</Text>
        </TouchableOpacity>
      </View>

      <ScrollView>
        <View style={styles.userSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>MM</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>Molefe Mofolo</Text>
            <Text style={styles.userUsername}>@molefe.mofolo</Text>
            <TouchableOpacity style={styles.privacyButton}>
              <Ionicons name="globe-outline" size={14} color={COLORS.textSecondary} />
              <Text style={styles.privacyText}>Public</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TextInput
          style={styles.postInput}
          placeholder="What's on your mind?"
          placeholderTextColor={COLORS.textTertiary}
          multiline
          value={postContent}
          onChangeText={setPostContent}
        />

        <View style={styles.mediaSection}>
          <Text style={styles.addToPost}>Add to your post</Text>
          <View style={styles.mediaButtons}>
            <TouchableOpacity style={styles.mediaButton} onPress={handleAddPhoto}>
              <Ionicons name="images" size={28} color="#6BCB77" />
              <Text style={styles.mediaText}>Photo</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.mediaButton} onPress={handleAddVideo}>
              <Ionicons name="videocam" size={28} color="#FF6B9D" />
              <Text style={styles.mediaText}>Video</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.mediaButton} onPress={handleTagFriends}>
              <Ionicons name="person-add" size={28} color="#9B59B6" />
              <Text style={styles.mediaText}>Tag</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.mediaButton} onPress={handleAddLocation}>
              <Ionicons name="location" size={28} color="#FFD93D" />
              <Text style={styles.mediaText}>Location</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: COLORS.surface 
  },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 16, 
    paddingVertical: 12, 
    borderBottomWidth: 1, 
    borderBottomColor: COLORS.border 
  },
  cancelButton: { 
    fontSize: 16, 
    color: COLORS.primary 
  },
  headerTitle: { 
    fontSize: 18, 
    fontWeight: '600', 
    color: COLORS.textPrimary 
  },
  postButton: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: COLORS.primary 
  },
  userSection: { 
    flexDirection: 'row', 
    padding: 16, 
    alignItems: 'center' 
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textInverse,
  },
  userInfo: { 
    marginLeft: 12, 
    flex: 1 
  },
  userName: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: COLORS.textPrimary 
  },
  userUsername: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  privacyButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 4, 
    marginTop: 4 
  },
  privacyText: { 
    fontSize: 12, 
    color: COLORS.textSecondary 
  },
  postInput: { 
    fontSize: 16, 
    color: COLORS.textPrimary, 
    paddingHorizontal: 16, 
    paddingVertical: 8, 
    minHeight: 120, 
    textAlignVertical: 'top' 
  },
  mediaSection: { 
    marginTop: 16, 
    paddingHorizontal: 16, 
    paddingVertical: 12, 
    borderTopWidth: 1, 
    borderTopColor: COLORS.border 
  },
  addToPost: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: COLORS.textPrimary, 
    marginBottom: 12 
  },
  mediaButtons: { 
    flexDirection: 'row', 
    justifyContent: 'space-around' 
  },
  mediaButton: { 
    alignItems: 'center', 
    gap: 8 
  },
  mediaText: { 
    fontSize: 12, 
    color: COLORS.textSecondary 
  },
});

export default CreatePostScreen;