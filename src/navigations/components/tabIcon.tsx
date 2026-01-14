import * as React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import COLOR from '../../config/colors';

export const TabIcons = (route: any, focused: any, color: any, size: any) => {
  // Use orange color when focused, otherwise use the default color
  const iconColor = focused ? COLOR.orange : color;
  
  var Icon;
  if (route.name === 'Home') {
    Icon = (
      <Ionicons
        name={focused ? 'home' : 'home-outline'}
        color={iconColor}
        size={25}
      />
    );
  } else if (route.name === 'Orders') {
    Icon = (
      <Ionicons
        name={focused ? 'bag' : 'bag-outline'}
        color={iconColor}
        size={25}
      />
    );
  } else if (route.name === 'Products') {
    Icon = (
      <Ionicons
        name={focused ? 'grid' : 'grid-outline'}
        color={iconColor}
        size={25}
      />
    );
  } else if (route.name === 'Settlement') {
    Icon = (
      <Ionicons
        name={focused ? 'document-text' : 'document-text-outline'}
        color={iconColor}
        size={25}
      />
    );
  }
  else if (route.name === 'Settings') {
    Icon = (
      <Ionicons
        name={focused ? 'settings' : 'settings-outline'}
        color={iconColor}
        size={25}
      />
    );
  }
  return Icon;
};
