import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

export type IconName =
  | 'heart'
  | 'plus'
  | 'trash'
  | 'check'
  | 'edit'
  | 'user'
  | 'settings'
  | 'lock'
  | 'mail'
  | 'search'
  | 'list'
  | 'grid'
  | 'logout'
  | 'chevron-right'
  | 'arrow-left'
  | 'star'
  | 'target'
  | 'briefcase'
  | 'book'
  | 'shopping-bag'
  | 'eye'
  | 'eye-off'
  | 'x'
  | 'more-vertical'
  | 'calendar'
  | 'flag'
  | 'sparkles'
  | 'filter'
  | 'check-circle'
  | 'circle'
  | 'home'
  | 'instagram';

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  style?: ViewStyle;
}

export const Icon: React.FC<IconProps> = ({
  name,
  size = 22,
  color = '#262626',
  style,
}) => {
  const getIconElement = () => {
    switch (name) {
      case 'home':
        return <Feather name="home" size={size} color={color} />;
      case 'plus':
        return <Feather name="plus" size={size} color={color} />;
      case 'trash':
        return <Feather name="trash-2" size={size} color={color} />;
      case 'check':
        return <Feather name="check" size={size} color={color} />;
      case 'check-circle':
        return <Feather name="check-circle" size={size} color={color} />;
      case 'circle':
        return <Feather name="circle" size={size} color={color} />;
      case 'edit':
        return <Feather name="edit-3" size={size} color={color} />;
      case 'user':
        return <Feather name="user" size={size} color={color} />;
      case 'settings':
        return <Feather name="settings" size={size} color={color} />;
      case 'lock':
        return <Feather name="lock" size={size} color={color} />;
      case 'mail':
        return <Feather name="mail" size={size} color={color} />;
      case 'search':
        return <Feather name="search" size={size} color={color} />;
      case 'list':
        return <Feather name="list" size={size} color={color} />;
      case 'grid':
        return <Feather name="grid" size={size} color={color} />;
      case 'logout':
        return <Feather name="log-out" size={size} color={color} />;
      case 'chevron-right':
        return <Feather name="chevron-right" size={size} color={color} />;
      case 'arrow-left':
        return <Feather name="arrow-left" size={size} color={color} />;
      case 'star':
        return <Feather name="star" size={size} color={color} />;
      case 'target':
        return <Feather name="target" size={size} color={color} />;
      case 'briefcase':
        return <Feather name="briefcase" size={size} color={color} />;
      case 'book':
        return <Feather name="book" size={size} color={color} />;
      case 'shopping-bag':
        return <Feather name="shopping-bag" size={size} color={color} />;
      case 'eye':
        return <Feather name="eye" size={size} color={color} />;
      case 'eye-off':
        return <Feather name="eye-off" size={size} color={color} />;
      case 'x':
        return <Feather name="x" size={size} color={color} />;
      case 'more-vertical':
        return <Feather name="more-vertical" size={size} color={color} />;
      case 'calendar':
        return <Feather name="calendar" size={size} color={color} />;
      case 'flag':
        return <Feather name="flag" size={size} color={color} />;
      case 'sparkles':
        return <MaterialCommunityIcons name="sparkles" size={size} color={color} />;
      case 'filter':
        return <Feather name="filter" size={size} color={color} />;
      case 'instagram':
        return <Ionicons name="logo-instagram" size={size} color={color} />;
      case 'heart':
        return <Ionicons name="heart" size={size} color={color} />;
      default:
        return <Feather name="help-circle" size={size} color={color} />;
    }
  };

  return <View style={[styles.container, style]}>{getIconElement()}</View>;
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
