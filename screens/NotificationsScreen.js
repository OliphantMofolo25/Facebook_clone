import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

export default function NotificationsScreen() {
  const notifications = [
    {
      id: '1',
      type: 'like',
      user: 'Bizzy Mejaro',
      action: 'liked your post',
      time: '2 hours ago',
      read: false,
    },
    {
      id: '2',
      type: 'comment',
      user: 'Kaytor Matooane',
      action: 'commented on your post',
      time: '5 hours ago',
      read: false,
    },
    {
      id: '3',
      type: 'follow',
      user: 'Thaabe Jr',
      action: 'started following you',
      time: '1 day ago',
      read: true,
    },
    {
      id: '4',
      type: 'like',
      user: 'Tinah Mokwenah',
      action: 'liked your comment',
      time: '2 days ago',
      read: true,
    },
  ];

  const getIcon = (type) => {
    switch(type) {
      case 'like': return 'heart';
      case 'comment': return 'chatbubble';
      case 'follow': return 'person-add';
      default: return 'notifications';
    }
  };

  const getIconColor = (type) => {
    switch(type) {
      case 'like': return COLORS.reactionLove;
      case 'comment': return COLORS.comment;
      case 'follow': return COLORS.primary;
      default: return COLORS.textSecondary;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {notifications.map((item) => (
          <TouchableOpacity key={item.id} style={[styles.notificationItem, !item.read && styles.unread]}>
            <View style={[styles.iconContainer, { backgroundColor: getIconColor(item.type) + '20' }]}>
              <Ionicons name={getIcon(item.type)} size={22} color={getIconColor(item.type)} />
            </View>
            <View style={styles.content}>
              <Text style={styles.notificationText}>
                <Text style={styles.userName}>{item.user}</Text>
                {' '}{item.action}
              </Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
            {!item.read && <View style={styles.unreadDot} />}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: COLORS.surface,
    marginBottom: 1,
  },
  unread: {
    backgroundColor: COLORS.primaryLight + '20',
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  notificationText: {
    fontSize: 14,
    color: COLORS.textPrimary,
    lineHeight: 20,
  },
  userName: {
    fontWeight: 'bold',
  },
  time: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    marginLeft: 8,
  },
});