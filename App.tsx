import 'react-native-reanimated';
import React from 'react';
import { NewAppScreen } from '@react-native/new-app-screen';
import { StyleSheet, View } from 'react-native';
// import * as Sentry from '@sentry/react-native';

// Sentry.init({
//   dsn: 'https://3b4860a6c55b24a385d6810723b6c3ee@o4511337348988928.ingest.de.sentry.io/4511337373630544',
//
//   // Adds more context data to events (IP address, cookies, user, etc.)
//   // For more information, visit: https://docs.sentry.io/platforms/react-native/data-management/data-collected/
//   sendDefaultPii: true,
//
//   // Enable Logs
//   enableLogs: true,
//
//   // Configure Session Replay
//   replaysSessionSampleRate: 0.1,
//   replaysOnErrorSampleRate: 1,
//   integrations: [Sentry.mobileReplayIntegration(), Sentry.feedbackIntegration()],
//
//   // uncomment the line below to enable Spotlight (https://spotlightjs.com)
//   // spotlight: __DEV__,
// });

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

// export default Sentry.wrap(App);
export default App;
