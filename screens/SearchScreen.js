import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  FlatList, 
  TouchableOpacity, 
  Image 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../theme/colors';

export default function SearchScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  
 
  const [allUsers] = useState([
    { 
      id: '1', 
      name: 'Molefe Mofolo', 
      username: '@molefe.mofolo', 
      avatar: { uri: 'https://ui-avatars.com/api/?name=Molefe+Mofolo&background=9B59B6&color=fff&size=128' },
      role: 'Software Engineering Student',
      isOnline: true
    },
    { 
      id: '2', 
      name: 'Bizzy Mejaro', 
      username: '@bizzy.mejaro', 
      avatar: { uri: 'https://ui-avatars.com/api/?name=Bizzy+Mejaro&background=6BCB77&color=fff&size=128' },
      role: 'Tech Enthusiast',
      isOnline: true
    },
    { 
      id: '3', 
      name: 'Kaytor Matooane', 
      username: '@kaytor.matooane', 
      avatar: { uri: 'https://ui-avatars.com/api/?name=Kaytor+Matooane&background=FF6B9D&color=fff&size=128' },
      role: 'ICT Student',
      isOnline: false
    },
    { 
      id: '4', 
      name: 'Thaabe Jr', 
      username: '@thaabejr', 
      avatar: { uri: 'https://ui-avatars.com/api/?name=Thaabe+Jr&background=FFD93D&color=fff&size=128' },
      role: 'Classmate',
      isOnline: true
    },
    { 
      id: '5', 
      name: 'Tinah Mokwenah', 
      username: '@tinah.mokwenah', 
      avatar: { uri: 'https://ui-avatars.com/api/?name=Tinah+Mokwenah&background=4D96FF&color=fff&size=128' },
      role: 'University Colleague',
      isOnline: false
    },
    { 
      id: '6', 
      name: 'Limkokwing Lesotho', 
      username: '@limkokwinglesotho', 
      avatar: { uri: 'https://ui-avatars.com/api/?name=Limkokwing+Lesotho&background=9B59B6&color=fff&size=128' },
      role: 'University Page',
      isOnline: true,
      isPage: true
    },
  ]);

  // Filter users based on search query
  const filteredUsers = allUsers.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderUserItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.userCard}
      onPress={() => console.log('Navigate to profile:', item.username)}
    >
      <View style={styles.avatarContainer}>
        <Image source={item.avatar} style={styles.avatar} />
        {item.isOnline && <View style={styles.onlineBadge} />}
      </View>
      <View style={styles.userInfo}>
        <Text style={styles.userName}>{item.name}</Text>
        <Text style={styles.userUsername}>{item.username}</Text>
        <Text style={styles.userRole}>{item.role}</Text>
      </View>
      <TouchableOpacity style={styles.followButton}>
        <Text style={styles.followButtonText}>Follow</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Icon name="people-outline" size={64} color={COLORS.textTertiary} />
      <Text style={styles.emptyStateText}>No users found</Text>
      <Text style={styles.emptyStateSubtext}>Try searching for a different name</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Search</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Icon name="search" size={20} color={COLORS.textTertiary} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search users by name or username..."
          placeholderTextColor={COLORS.textTertiary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Icon name="close-circle" size={20} color={COLORS.textTertiary} />
          </TouchableOpacity>
        )}
      </View>

      {/* Results Count */}
      {searchQuery.length > 0 && (
        <View style={styles.resultsCount}>
          <Text style={styles.resultsCountText}>
            Found {filteredUsers.length} user{filteredUsers.length !== 1 ? 's' : ''}
          </Text>
        </View>
      )}

      {/* Users List */}
      <FlatList
        data={filteredUsers}
        renderItem={renderUserItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={searchQuery.length > 0 ? renderEmptyState : null}
      />

      {/* Recent Searches Section (when no search query) */}
      {searchQuery.length === 0 && (
        <View style={styles.recentSection}>
          <Text style={styles.recentTitle}>Recent Searches</Text>
          <View style={styles.recentContainer}>
            {['Bizzy Mejaro', 'Tinah Mokwenah'].map((name, index) => (
              <TouchableOpacity 
                key={index} 
                style={styles.recentChip}
                onPress={() => setSearchQuery(name)}
              >
                <Icon name="time-outline" size={16} color={COLORS.textSecondary} />
                <Text style={styles.recentChipText}>{name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    marginHorizontal: 16,
    marginBottom: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 12,
    color: COLORS.textPrimary,
  },
  resultsCount: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  resultsCountText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: COLORS.shadowLight,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: COLORS.success,
    borderWidth: 2,
    borderColor: COLORS.surface,
  },
  userInfo: {
    flex: 1,
    marginLeft: 12,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  userUsername: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  userRole: {
    fontSize: 12,
    color: COLORS.textTertiary,
    marginTop: 2,
  },
  followButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  followButtonText: {
    color: COLORS.textInverse,
    fontSize: 13,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    color: COLORS.textSecondary,
    marginTop: 16,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: COLORS.textTertiary,
    marginTop: 8,
  },
  recentSection: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  recentTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  recentContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  recentChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 6,
  },
  recentChipText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
});