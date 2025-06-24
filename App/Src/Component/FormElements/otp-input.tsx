import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const OtpInput: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text>OtpInput</Text>
    </View>
  );
};

export default OtpInput;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
