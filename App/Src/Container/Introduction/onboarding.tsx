/* File : onboarding.tsx
 * Description : onboarding screen
 * Author URI : https://evoqins.com
 * Integrations : react-native-linear-gradient,react-native-swiper-flatlist,@react-navigation/stack,@react-navigation/native
 * Version : v1.1
 */

import React, { useState, useRef, useContext, useEffect } from 'react';
import { View, Text, ScrollView, ImageBackground, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SwiperFlatList } from 'react-native-swiper-flatlist';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { PrimaryButton } from '../../Component/Button';
import Images from '../../../Assets/Images';
import { Image } from 'react-native';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { AuthContext } from '../../../Navigator/router';
import EncryptedStorage from 'react-native-encrypted-storage';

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
    title: 'Sync Your Portfolio, Get Personal Advice',
  },
];

const Onboarding: React.FC = () => {
  // context declaration
  const { signUp } = useContext<AuthContextProps>(AuthContext);

  // reference variables
  const introRef = useRef<any>(null);

  // useState variable
  // const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [UIIndex, setUIIndex] = useState<number>(0);

  // Function - handle get start
  function _getStart() {
    signUp();
    // navigation.navigate('test');
  }

  // initial hide splash screen
  useEffect(() => {
    _installStatus(); // update install status
  }, []);

  // Function app install status
  async function _installStatus() {
    try {
      await EncryptedStorage.setItem('@NEW_USER', 'true');
    } catch (error) {
      console.log('error in _installStatus function in onBoarding :: ', error);
    }
  }

  // Inline component - progress indicator
  const ProgressIndicator = () => {
    const _handlePrev = () => {
      if (UIIndex > 0 && introRef.current) {
        introRef.current.scrollToIndex({ index: UIIndex - 1 });
      }
    };

    const _handleNext = () => {
      if (UIIndex < ONBOARD_DATA.length - 1 && introRef.current) {
        introRef.current.scrollToIndex({ index: UIIndex + 1 });
      }
    };

    return (
      <View
        style={[
          Styles.flexOne,
          Styles.rowSpaceCenter,
          // Styles.paddingVertical16,
          Styles.marginBottom32,
        ]}
      >
        <TouchableOpacity activeOpacity={0.8} onPress={_handlePrev}>
          <Icon
            name="right-arrow"
            size={scaleWidth(18)}
            color={COLORS.BLACK}
            style={[Styles.transForm180]}
          />
        </TouchableOpacity>
        <View style={[Styles.rowCenter]}>
          {ONBOARD_DATA.map((item, index) => (
            <View
              key={index}
              style={[
                Styles.Height3,
                Styles.Width40,
                Styles.borderRadius6,
                index == UIIndex
                  ? Styles.backgroundPrimaryColor
                  : Styles.backgroundColorLavenderMist,
                index != ONBOARD_DATA.length - 1 && Styles.marginRight10,
              ]}
            />
          ))}
        </View>
        <TouchableOpacity activeOpacity={0.8} onPress={_handleNext}>
          <Icon name="right-arrow" size={scaleWidth(18)} color={COLORS.BLACK} />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: '#0F0F0F' }]} edges={['top']}>
      {/* status bar */}
      {/* <StatusBar barStyle={'dark-content'} backgroundColor="transparent" /> */}
      <ImageBackground
        source={Images.finger_print}
        style={[Styles.flexGrowOne, Styles.FullHeight, Styles.Width360, Styles.justifyCenter]}
      >
        <View style={[Styles.alignSelfCenter, Styles.marginTop30]}>
          <Image
            source={Images.logo_text}
            style={[Styles.Width139, Styles.Height36, Styles.resizeModeContain]}
          />
        </View>
        <ScrollView
          style={[Styles.flexOne]}
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[Styles.flexGrowOne, Styles.marginTop16]}
          overScrollMode={'never'}
        >
          <SwiperFlatList
            autoplay={true}
            autoplayLoop={true}
            autoplayDelay={3}
            index={UIIndex}
            data={ONBOARD_DATA}
            scrollEnabled={true}
            overScrollMode={'never'}
            bounces={false}
            ref={introRef}
            style={[Styles.flexOne]}
            onChangeIndex={({ index }) => setUIIndex(index)}
            renderItem={({ item }) => (
              <View style={[Styles.alignSelfFlexEnd]}>
                <ImageBackground
                  source={item.image}
                  style={[
                    Styles.flexGrowOne,
                    Styles.FullHeight,
                    Styles.Width360,
                    Styles.justifyCenter,
                  ]}
                  imageStyle={[Styles.resizeModeContain]}
                >
                  <LinearGradient
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 0.85 }}
                    locations={[0.7, 1]}
                    colors={['#FFFFFF00', '#FFFFFF']}
                    style={[Styles.flexOne]}
                  >
                    {/* container */}
                    <View
                      style={[Styles.flexOne, Styles.paddingHorizontal16, Styles.justifyFlexEnd]}
                    >
                      {/* description */}
                      <View
                        style={[
                          Styles.alignItemsCenter,
                          Styles.justifyCenter,
                          Styles.paddingHorizontal16,
                          Styles.marginBottom24,
                        ]}
                      >
                        <Text
                          style={[
                            Styles.poppinsBold,
                            Styles.fontSize24,
                            Styles.lineHeight28,
                            Styles.colorBlack,
                            Styles.textAlignCenter,
                          ]}
                        >
                          {item.title?.replace(/,\s*/g, ',\n')}
                        </Text>
                      </View>
                    </View>
                  </LinearGradient>
                </ImageBackground>
              </View>
            )}
          />
          <View
            style={[
              Styles.backgroundColorWhite,
              Styles.paddingHorizontal16,
              Styles.paddingBottom32,
            ]}
          >
            {/* progress indicator */}
            <ProgressIndicator />
            {/* get started button */}
            <View style={[Styles.marginTop8]}>
              <PrimaryButton
                type={1}
                label={'Get started'}
                isDisabled={false}
                loading={false}
                card={false}
                onPress={_getStart}
              />
            </View>
          </View>
        </ScrollView>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default Onboarding;
