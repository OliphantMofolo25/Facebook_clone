import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

const Navbar = ({ state, descriptors, navigation }) => {
  const getIconName = (routeName, isFocused) => {
    const icons = {
      Home: isFocused ? 'home' : 'home-outline',
      Search: isFocused ? 'search' : 'search-outline',
      AddPost: 'add-circle',
      Notifications: isFocused ? 'notifications' : 'notifications-outline',
      Profile: isFocused ? 'person' : 'person-outline',
    };
    return icons[routeName];
  };

  const getLabel = (routeName) => {
    const labels = {
      Home: 'Home',
      Search: 'Search',
      AddPost: '',
      Notifications: 'Alerts',
      Profile: 'Profile',
    };
    return labels[routeName];
  };

  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const label = getLabel(route.name);
        const iconName = getIconName(route.name, isFocused);

        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        if (route.name === 'AddPost') {
          return (
            <TouchableOpacity key={index} onPress={onPress} style={styles.addButton} activeOpacity={0.8}>
              <View style={styles.addButtonInner}>
                <Ionicons name={iconName} size={32} color="#FFFFFF" />
              </View>
            </TouchableOpacity>
          );
        }

        return (
          <TouchableOpacity key={index} onPress={onPress} style={styles.tabButton}>
            <Ionicons name={iconName} size={24} color={isFocused ? COLORS.primary : COLORS.textSecondary} />
            {label !== '' && <Text style={[styles.tabLabel, { color: isFocused ? COLORS.primary : COLORS.textSecondary }]}>{label}</Text>}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    paddingBottom: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
  },
  tabLabel: {
    fontSize: 11,
    marginTop: 4,
  },
  addButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -20,
  },
  addButtonInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.shadowLight,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
});

export default Navbar;