import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../theme/colors';

const Avatar = ({ source, size = 40, onPress, showBorder = false }) => {
  const avatarStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
  };

  const containerStyle = {
    width: showBorder ? size + 4 : size,
    height: showBorder ? size + 4 : size,
    borderRadius: showBorder ? (size + 4) / 2 : size / 2,
    borderWidth: showBorder ? 2 : 0,
    borderColor: COLORS.storyBorder,
    justifyContent: 'center',
    alignItems: 'center',
  };

  const AvatarContent = () => (
    <View style={containerStyle}>
      <Image source={source} style={[styles.avatar, avatarStyle]} resizeMode="cover" />
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress}>
        <AvatarContent />
      </TouchableOpacity>
    );
  }
  return <AvatarContent />;
};

const styles = StyleSheet.create({
  avatar: {
    backgroundColor: COLORS.border,
  },
});

export default Avatar;