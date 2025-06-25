/* File : onboarding.tsx
 * Description : onboarding screen
 * Author URI : https://evoqins.com
 * Integrations : react-native-linear-gradient,react-native-swiper-flatlist,@react-navigation/stack,@react-navigation/native
 * Version : v1.1
 */

import React, { useState, useRef, useContext } from 'react';
import { View, Text, ScrollView, ImageBackground, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SwiperFlatList } from 'react-native-swiper-flatlist';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { PrimaryButton } from '../../Component/Button';
import Images from '../../../Assets/Images';
import { scaleHeight, scaleWidth } from '../../../Helper/responsive';
import { Image } from 'react-native';
import { AuthContext } from '../../../Navigator/router';

// Define types for context values
interface AuthContextProps {
  signUp: () => void;
}

// on board data
const ONBOARD_DATA = [
  {
    id: 1,
    image: Images.onboarding_bg1,
    title: 'Baskets Built Around Your Financial Goals',
  },
  {
    id: 2,
    image: Images.onboarding_bg2,
    title: 'Make “someday” a solid plan.',
  },
  {
    id: 3,
    image: Images.onboarding_bg3,
    title: 'Your Portfolio, Your Financial Story',
  },
  {
    id: 4,
    image: Images.onboarding_bg4,
    title: 'Sync',
  },
];

// Define the parameter types for each screen in the stack
// type RootStackParamList = {
//   'signup': undefined
// };

// Define the navigation prop type
// type NavigationType = StackNavigationProp<RootStackParamList>;

const Onboarding: React.FC = () => {
  // context declaration
  const { signUp } = useContext<AuthContextProps>(AuthContext);

  // navigation declaration
  // const navigation = useNavigation<NavigationType>();

  // reference variables
  const introRef = useRef<any>(null);

  // useState variable
  // const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [UIIndex, setUIIndex] = useState<number>(0);

  // Function - handle get start
  function _getStart() {
    signUp();
  }

  // Inline component - progress indicator
  const ProgressIndicator = () => {
    return (
      <View style={styles.progressContainer}>
        <View style={styles.progressIndicator}>
          {ONBOARD_DATA.map((item, index) => (
            <View
              key={index}
              style={{
                ...styles.line,
                backgroundColor: index == UIIndex ? COLORS.PRIMARY : COLORS.LAVENDER_MIST,
                marginRight: index != ONBOARD_DATA.length - 1 ? scaleWidth(10) : 0,
              }}
            />
          ))}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.mainContainer} edges={['top']}>
      {/* status bar */}
      {/* <StatusBar barStyle={'dark-content'} backgroundColor="transparent" /> */}

      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        colors={['#0F0F0F', '#251641', '#572FA4', COLORS.WHITE]}
        locations={[0, 0.3, 0.55, 0.75]}
        style={{ flex: 1 }}
      >
        <ImageBackground source={Images.finger_print} style={styles.background}>
          <View style={styles.logoContainer}>
            <Image source={Images.logo_text} style={styles.logo} />
          </View>
          <ScrollView
            style={styles.scroll}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContainer}
            overScrollMode={'never'}
          >
            <SwiperFlatList
              autoplay={true}
              autoplayLoop={true}
              index={UIIndex}
              data={ONBOARD_DATA}
              scrollEnabled={true}
              overScrollMode={'never'}
              bounces={false}
              ref={introRef}
              style={[Styles.flexOne]}
              onChangeIndex={({ index }) => setUIIndex(index)}
              renderItem={({ item }) => (
                <View style={{ alignSelf: 'flex-end' }}>
                  <ImageBackground source={item.image} style={styles.itemImage}>
                    <LinearGradient
                      start={{ x: 0, y: 0 }}
                      end={{ x: 0, y: 0.85 }}
                      locations={[0.7, 1]}
                      colors={['#FFFFFF00', '#FFFFFF']}
                      style={{ flex: 1 }}
                    >
                      {/* container */}
                      <View style={styles.itemTextContainer}>
                        {/* description */}
                        <View style={styles.textContainer}>
                          <Text style={styles.title}>{item.title}</Text>
                        </View>
                      </View>
                    </LinearGradient>
                  </ImageBackground>
                </View>
              )}
            />
            <View style={styles.buttonContainer}>
              {/* progress indicator */}
              <ProgressIndicator />

              {/* get started button  */}
              <PrimaryButton
                label={'Get Started'}
                isDisabled={false}
                loading={false}
                card={false}
                onPress={_getStart}
              />
            </View>
          </ScrollView>
        </ImageBackground>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default Onboarding;

const styles = StyleSheet.create({
  mainContainer: {
    flexGrow: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    marginTop: scaleWidth(16),
  },
  scroll: {
    flex: 1,
  },
  background: {
    flexGrow: 1,
    height: '100%',
    width: scaleWidth(360),
    paddingVertical: scaleWidth(16),
    justifyContent: 'center',
  },
  itemImage: {
    flex: 1,
    height: scaleHeight(397),
    width: scaleWidth(360),
  },
  itemTextContainer: {
    flex: 1,
    paddingHorizontal: scaleWidth(16),
    justifyContent: 'flex-end',
  },
  textContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: scaleWidth(34),
    paddingHorizontal: scaleWidth(16),
  },
  title: {
    fontFamily: CONSTANTS.Fonts.bold,
    fontSize: scaleWidth(24),
    lineHeight: scaleWidth(28),
    color: COLORS.TEXT_BLACK,
    textAlign: 'center',
  },
  buttonContainer: {
    backgroundColor: COLORS.WHITE,
    paddingHorizontal: scaleWidth(16),
    marginBottom: scaleWidth(32),
  },
  progressContainer: {
    paddingHorizontal: scaleWidth(26),
    paddingVertical: scaleWidth(16),
    marginBottom: scaleWidth(32),
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  line: {
    height: scaleHeight(3),
    width: scaleWidth(40),
    borderRadius: scaleWidth(6),
  },
  logoContainer: {
    marginTop: scaleWidth(30),
    alignSelf: 'center',
  },
  logo: {
    width: scaleWidth(144),
    height: scaleHeight(41),
  },
});
