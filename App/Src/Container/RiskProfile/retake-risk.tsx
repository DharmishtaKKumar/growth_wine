import React, { useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, Animated, BackHandler } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

//manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import LinearGradient from 'react-native-linear-gradient';
import { AnimatedPyramidBarGraph } from '../../Component/ProgressBar';
// import COLOUR from '../../../Theme/colors';
import { Statusbar } from '../../Component/Statusbar';
import { RecommendedBasket } from '../../Component/Modal';
import Images from '../../../Assets/Images';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import { useSelector } from 'react-redux';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'risk-question': { type: number };
};

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const RetakeRisk: React.FC = () => {
  const navigation = useNavigation<NavigationType>();
  const PROFILE_DATA = useSelector((state: any) => state.Reducer.USER_DATA);
  const [selectedValue, setSelectedValue] = useState<number | null>(null);
  const [showContent, setShowContent] = useState(false);
  const [content, setContent] = useState<any>({});
  const translateY = useRef(new Animated.Value(50)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const backAction = () => {
      if (showContent) {
        setShowContent(false);
        navigation.goBack();
        return true;
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);

    return () => backHandler.remove();
  }, [showContent]);

  useEffect(() => {
    if (PROFILE_DATA?.risk_score) {
      setContent(PROFILE_DATA?.risk_score);
      console.log(' PROFILE_DATA?.risk_score', PROFILE_DATA?.risk_score);
    }
  }, [PROFILE_DATA?.risk_score]);

  useEffect(() => {
    setSelectedValue(4);
  }, [selectedValue]);

  useEffect(() => {
    setTimeout(() => {
      setShowContent(true);
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }, 1500);
  }, []);

  // Function - handle retake risk
  const _handleRetakeRisk = () => {
    setShowContent(false);
    navigation.replace('risk-question', { type: 2 });
  };

  // Function - go back
  const _handleBack = () => {
    setShowContent(false);
    navigation.goBack();
  };

  const _getRiskColor = (investmentStyleText?: string) => {
    switch (investmentStyleText) {
      case 'Very Low Risk':
        return '#01CE34';

      case 'Low Risk':
        return '#9FEF00';

      case 'Moderate Risk':
        return '#FEDA2A';

      case 'High Risk':
        return '#FF6A00';

      case 'Very High Risk':
        return '#FF3A1A';

      default:
        return COLORS.WHITE;
    }
  };

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorDark]}
      forceInset={CONSTANTS.forceInset}
    >
      {/* status bar */}
      <Statusbar type={3} />
      <LinearGradient
        colors={['#0F0F0F', '#251641', '#572FA4']}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={[Styles.flexOne]}
      >
        <View style={[Styles.flexOne]}>
          <ScrollView
            style={[Styles.flexOne]}
            keyboardShouldPersistTaps={'always'}
            overScrollMode="never"
            bounces={false}
            showsVerticalScrollIndicator={false}
          >
            {/* navigation bar */}
            <View style={[Styles.paddingVertical16, Styles.paddingHorizontal16]}>
              {
                <Icon
                  name={'back-arrow'}
                  size={scaleWidth(20)}
                  color={COLORS.WHITE}
                  style={[Styles.alignSelfFlexStart]}
                />
              }
            </View>

            {showContent && (
              <View style={[]}>
                <View style={[Styles.row, Styles.alignItemsFlexEnd, Styles.paddingHorizontal90]}>
                  <Text
                    style={[
                      Styles.fontSize32,
                      Styles.lineHeight40,
                      Styles.poppinsBold,
                      Styles.colorWhite,
                      Styles.textAlignCenter,
                    ]}
                  >
                    GO FOR GROWTH
                  </Text>

                  <View style={[Styles.HeightWidth38, Styles.overFlow]}>
                    <Animated.Image
                      source={Images.up_arrow_gif}
                      style={[
                        Styles.HeightWidth38,
                        {
                          transform: [{ translateY }],
                          opacity,
                        },
                      ]}
                    />
                  </View>
                </View>
                <View style={[Styles.paddingHorizontal40, Styles.paddingTop20]}>
                  <View style={[Styles.row, Styles.flexOne, Styles.flexWrap]}>
                    <Text
                      style={[
                        Styles.poppinsRegular,
                        Styles.fontSize14,
                        Styles.lineHeight22,
                        Styles.colorWhite,
                        Styles.textAlignCenter,
                      ]}
                    >
                      {content?.prefix_text}{' '}
                    </Text>
                    <View
                      style={[
                        Styles.Height24,
                        Styles.center,
                        Styles.backgroundColorWhite15,
                        Styles.borderRadius16,
                        Styles.paddingHorizontal6,
                        Styles.paddingVertical2,
                      ]}
                    >
                      <Text
                        style={[
                          Styles.poppinsMedium,
                          Styles.fontSize14,
                          Styles.lineHeight16,
                          Styles.textAlignCenter,
                          { color: _getRiskColor(content?.investment_style_text) },
                        ]}
                      >
                        {content?.risk_text}
                      </Text>
                    </View>
                    <Text
                      style={[
                        Styles.poppinsRegular,
                        Styles.fontSize14,
                        Styles.lineHeight22,
                        Styles.colorWhite,
                        // Styles.textAlignCenter,
                        Styles.flexOne,
                        // Styles.flexWrap
                      ]}
                    >
                      {' '}
                      {content?.suffix_text}
                    </Text>
                  </View>
                </View>
              </View>
            )}

            <View
              style={[{ position: 'absolute', top: CONSTANTS.Height / 3 }, Styles.marginRight24]}
            >
              <AnimatedPyramidBarGraph targetValue={content?.score} />
            </View>
          </ScrollView>
        </View>
      </LinearGradient>
      {showContent && (
        <RecommendedBasket
          show={showContent}
          type={2}
          onRetake={_handleRetakeRisk}
          onPressBack={_handleBack}
        />
      )}
    </SafeAreaView>
  );
};

export default RetakeRisk;
