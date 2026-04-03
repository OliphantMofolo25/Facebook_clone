import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS } from '../theme/colors';

const CreatePostModal = ({ visible, onClose, onSubmit }) => {
  const [postContent, setPostContent] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);

  const handlePost = () => {
    if (postContent.trim()) {
      onSubmit(postContent, selectedImage);
      setPostContent('');
      setSelectedImage(null);
      onClose();
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.modalContainer}
      >
        <LinearGradient
          colors={[COLORS.background, COLORS.backgroundDark]}
          style={styles.modalContent}
        >
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={28} color={COLORS.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Create Post</Text>
            <TouchableOpacity onPress={handlePost}>
              <LinearGradient
                colors={COLORS.primaryGradient}
                style={styles.postButton}
              >
                <Text style={styles.postButtonText}>Post</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <TextInput
            style={styles.input}
            placeholder="What's on your mind?"
            placeholderTextColor={COLORS.textTertiary}
            multiline
            value={postContent}
            onChangeText={setPostContent}
          />

          {selectedImage && (
            <View style={styles.imagePreview}>
              <Image source={{ uri: selectedImage }} style={styles.previewImage} />
              <TouchableOpacity 
                style={styles.removeImage}
                onPress={() => setSelectedImage(null)}
              >
                <Ionicons name="close-circle" size={28} color={COLORS.error} />
              </TouchableOpacity>
            </View>
          )}

          <View style={styles.mediaBar}>
            <Text style={styles.mediaTitle}>Add to your post</Text>
            <View style={styles.mediaButtons}>
              <TouchableOpacity style={styles.mediaButton}>
                <Ionicons name="images" size={28} color="#6BCB77" />
                <Text style={styles.mediaText}>Photo</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.mediaButton}>
                <Ionicons name="videocam" size={28} color="#FF6B9D" />
                <Text style={styles.mediaText}>Video</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.mediaButton}>
                <Ionicons name="location" size={28} color="#FFD93D" />
                <Text style={styles.mediaText}>Location</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.mediaButton}>
                <Ionicons name="happy" size={28} color="#9B59B6" />
                <Text style={styles.mediaText}>Feeling</Text>
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
  },
  modalContent: {
    flex: 1,
    paddingTop: 50,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  postButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  postButtonText: {
    color: COLORS.textInverse,
    fontWeight: '600',
  },
  input: {
    fontSize: 16,
    color: COLORS.textPrimary,
    paddingHorizontal: 16,
    paddingVertical: 16,
    minHeight: 150,
    textAlignVertical: 'top',
  },
  imagePreview: {
    margin: 16,
    position: 'relative',
  },
  previewImage: {
    width: '100%',
    height: 200,
    borderRadius: 16,
  },
  removeImage: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: COLORS.surface,
    borderRadius: 15,
  },
  mediaBar: {
    marginTop: 'auto',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  mediaTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  mediaButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  mediaButton: {
    alignItems: 'center',
    gap: 8,
  },
  mediaText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
});

export default CreatePostModal;