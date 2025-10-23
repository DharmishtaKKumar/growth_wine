import 'react-native-reanimated';
import React from 'react';
import { NewAppScreen } from '@react-native/new-app-screen';
import { StyleSheet, View } from 'react-native';

const App: React.FC = () => {
  // const isDarkMode = useColorScheme() === 'dark';

  return (
    <View style={styles.container}>
      <NewAppScreen templateFileName="App" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
