/* 
    File: country.tsx
    Description: country modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const CountryModal: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text>CountryModal</Text>
    </View>
  );
};

export default CountryModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
