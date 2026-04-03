import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Image,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

const { width } = Dimensions.get('window');

const Sidebar = ({ visible, onClose, navigation, currentUser }) => {
  const translateX = React.useRef(new Animated.Value(-width)).current;

  React.useEffect(() => {
    if (visible) {
      Animated.spring(translateX, {
        toValue: 0,
        useNativeDriver: true,
        tension: 50,
        friction: 7,
      }).start();
    } else {
      Animated.spring(translateX, {
        toValue: -width,
        useNativeDriver: true,
        tension: 50,
        friction: 7,
      }).start();
    }
  }, [visible]);

  const menuItems = [
    { icon: 'home-outline', label: 'Home', screen: 'Home', color: '#9B59B6' },
    { icon: 'search-outline', label: 'Search', screen: 'Search', color: '#6BCB77' },
    { icon: 'add-circle-outline', label: 'Create Post', screen: 'AddPost', color: '#FFD93D' },
    { icon: 'notifications-outline', label: 'Notifications', screen: 'Notifications', color: '#FF6B9D' },
    { icon: 'person-outline', label: 'Profile', screen: 'Profile', color: '#4D96FF' },
    { icon: 'settings-outline', label: 'Settings', screen: 'Settings', color: '#B8B9D1' },
    { icon: 'help-circle-outline', label: 'Help', screen: 'Help', color: '#7A7D9E' },
  ];

  return (
    <Animated.View style={[styles.container, { transform: [{ translateX }] }]}>
      <SafeAreaView style={styles.sidebar}>
        {/* User Profile Section */}
        <View style={styles.userSection}>
          <Image source={currentUser.avatar} style={styles.userAvatar} />
          <Text style={styles.userName}>{currentUser.name}</Text>
          <Text style={styles.userUsername}>{currentUser.username}</Text>
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => {
                navigation.navigate(item.screen);
                onClose();
              }}
            >
              <View style={[styles.iconContainer, { backgroundColor: item.color + '20' }]}>
                <Ionicons name={item.icon} size={24} color={item.color} />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>SocialApp v2.0</Text>
          <Text style={styles.footerSubtext}>Redesigned with 💜</Text>
        </View>
      </SafeAreaView>
      
      {/* Overlay */}
      {visible && (
        <TouchableOpacity style={styles.overlay} onPress={onClose} activeOpacity={1} />
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: width * 0.75,
    zIndex: 1000,
    flexDirection: 'row',
  },
  sidebar: {
    flex: 1,
    backgroundColor: COLORS.surface,
    paddingTop: 20,
  },
  userSection: {
    alignItems: 'center',
    paddingVertical: 30,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginBottom: 20,
  },
  userAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
    borderWidth: 3,
    borderColor: COLORS.primary,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  userUsername: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  menuSection: {
    flex: 1,
    paddingHorizontal: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    marginVertical: 4,
    borderRadius: 12,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuLabel: {
    fontSize: 16,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  footerSubtext: {
    fontSize: 10,
    color: COLORS.textTertiary,
    marginTop: 4,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: width * 0.75,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.overlay,
  },
});

export default Sidebar;