import React from 'react';
import { Image, StyleSheet } from 'react-native';

interface AlabaLogoProps {
  size?: number;
}

const AlabaLogo: React.FC<AlabaLogoProps> = ({ size = 120 }) => {
  return (
    <Image
      source={require('../../assets/images/logo.png')}
      style={[styles.logo, { width: size, height: size }]}
      resizeMode="contain"
    />
  );
};

const styles = StyleSheet.create({
  logo: {
    borderRadius: 20,
  },
});

export default AlabaLogo;
