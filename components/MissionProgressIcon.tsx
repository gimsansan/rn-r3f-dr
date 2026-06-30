import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface MissionProgressIconProps {
  progress: number;
  total: number;
}

export const MissionProgressIcon: React.FC<MissionProgressIconProps> = ({ progress, total }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Mission: {progress}/{total}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 8,
  },
  text: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
