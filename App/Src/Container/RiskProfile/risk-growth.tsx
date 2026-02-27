import React, { useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, StackActions, useIsFocused, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

//manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import LinearGradient from 'react-native-linear-gradient';
import { AnimatedPyramidBarGraph } from '../../Component/ProgressBar';
// import COLOUR from '../../../Theme/colors';
import { Statusbar } from '../../Component/Statusbar';
import { RecommendedBasket } from '../../Component/Modal';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  home: undefined;
  'basket-list': undefined;
};

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type RiskGrowthProp = RouteProp<any, any>;

// Define the type for component props
type RiskGrowthProps = {
  route: RiskGrowthProp;
};

const RiskGrowth: React.FC<RiskGrowthProps> = (props: RiskGrowthProps) => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();
  const isFocused = useIsFocused();

  const [selectedValue, setSelectedValue] = useState<number | null>(null);
  const [showContent, setShowContent] = useState(false);
  const [content, setContent] = useState<any>({});
  const translateY = useRef(new Animated.Value(50)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const [basketData, setBasketData] = useState<any>([]);

  useEffect(() => {
    if (props.route.params?.data) {
      setContent(props.route.params?.data);
      setBasketData(props.route?.params?.data?.basket_suggestion);
      console.log('props.route.params?.data', props.route.params?.data);
    }
  }, [props.route.params?.data]);

  useEffect(() => {
    setSelectedValue(4);
  }, [selectedValue]);

  useEffect(() => {
    if (isFocused) {
      setShowContent(false);

      translateY.setValue(50);
      opacity.setValue(0);

      const timer = setTimeout(() => {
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
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [isFocused]);

  const _handleSkip = () => {
    setShowContent(false);
    navigation.dispatch(StackActions.popToTop());
  };

  //Function handle view basket
  const _handleViewBasket = (basketId: number) => {
    setShowContent(false);
    navigation.navigate('basket-detail', {
      basketId,
    });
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
                      {content?.risk_score?.prefix_text}{' '}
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
                          { color: _getRiskColor(content?.risk_score?.investment_style_text) },
                        ]}
                      >
                        {content?.risk_score?.risk_text}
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
                      {content?.risk_score?.suffix_text}
                    </Text>
                  </View>
                </View>
              </View>
            )}

            <View
              style={[{ position: 'absolute', top: CONSTANTS.Height / 3 }, Styles.marginRight24]}
            >
              <AnimatedPyramidBarGraph targetValue={content?.risk_score?.score} />
            </View>
          </ScrollView>
        </View>
      </LinearGradient>
      {showContent && (
        <RecommendedBasket
          show={showContent}
          basketData={basketData}
          onSkip={_handleSkip}
          onView={_handleViewBasket}
          type={1}
          onPressBack={_handleBack}
        />
      )}
    </SafeAreaView>
  );
};
export default RiskGrowth;
