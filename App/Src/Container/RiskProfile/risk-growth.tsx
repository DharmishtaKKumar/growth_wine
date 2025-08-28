import React, { useContext, useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

//manual imports
import { CONSTANTS, Styles } from '../../../Theme';
import LinearGradient from 'react-native-linear-gradient';
import { CustomNavBar } from '../../Component/Header';
import { AnimatedPyramidBarGraph } from '../../Component/ProgressBar';
// import COLOUR from '../../../Theme/colors';
import { Statusbar } from '../../Component/StatusBar';
import { RecommendedBasket } from '../../Component/Modal';
import Images from '../../../Assets/Images';
import { AuthContext } from '../../../Navigator/router';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'risk-question': { type: number };
};

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

interface AuthContextProps {
  logIn: () => void;
  signIn: () => void;
}

// Define the type for navigation props
type RiskGrowthProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type RiskGrowthProps = {
  route: RiskGrowthProp;
};

const RiskGrowth: React.FC<RiskGrowthProps> = (props: RiskGrowthProps) => {
  // navigation declaration
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  const { signIn } = useContext<AuthContextProps>(AuthContext);

  // const getColor = (value: number): string => {
  //   if (value >= 1 && value <= 3) return COLOUR.VIVID_MALACHITE;
  //   if (value >= 4 && value <= 7) return '#F56200';
  //   return COLOUR.PERSIAN_RED;
  // };

  const [selectedValue, setSelectedValue] = useState<number | null>(null);
  const [showContent, setShowContent] = useState(false);
  const [content, setContent] = useState<any>({});
  const translateY = useRef(new Animated.Value(50)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const [type, setType] = useState<number>(0);

  useEffect(() => {
    if (props.route.params?.type) {
      setType(props.route.params?.type);
      console.log('type :::', props.route.params?.type);
    }
  }, [props.route.params?.type]);

  useEffect(() => {
    if (props.route.params?.type) {
      setType(props.route.params?.type);
      console.log('type :::', props.route.params?.type);
    }
    if (props.route.params?.data) {
      setContent(props.route.params?.data);
      console.log('props.route.params?.data', props.route.params?.data);
      setType(props.route.params?.type);
      console.log('type :::');
    }
  }, [props.route.params?.data]);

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

  const _handleSkip = () => {
    signIn();
  };
  const _handleViewBasket = () => {
    signIn();
  };

  // Function - handle retake risk
  const _handleRetakeRisk = () => {
    navigation.navigate('risk-question', { type: 1 });
  };

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorDark]}
      forceInset={CONSTANTS.forceInset}
      edges={['top']}
    >
      <LinearGradient
        colors={['#0F0F0F', '#251641', '#572FA4']}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={[Styles.flexOne]}
      >
        {/* status bar */}
        <Statusbar type={3} />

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
              <CustomNavBar navigationEnabled={true} type={2} />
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
                  {/* <Text
                    style={[
                      Styles.poppinsRegular,
                      Styles.fontSize14,
                      Styles.lineHeight22,
                      Styles.colorWhite,
                      Styles.textAlignCenter,
                    ]}
                  >
                    Your{' '}
                    <Text
                      style={[
                        Styles.poppinsMedium,
                        Styles.fontSize14,
                        Styles.lineHeight22,
                        Styles.textAlignCenter,
                        { color: getColor(selectedValue) },
                      ]}
                    >
                      Very Aggressive
                    </Text>
                    <Text
                      style={[
                        Styles.poppinsRegular,
                        Styles.fontSize14,
                        Styles.lineHeight22,
                        Styles.colorWhite,
                        Styles.textAlignCenter,
                      ]}
                    >
                      {` risk profile indicates you're aiming for high growth.`}
                    </Text>
                  </Text> */}
                  <Text
                    style={[
                      Styles.poppinsRegular,
                      Styles.fontSize14,
                      Styles.lineHeight22,
                      Styles.colorWhite,
                      Styles.textAlignCenter,
                    ]}
                  >
                    {content?.score_text}
                  </Text>
                </View>
              </View>
            )}

            <View style={{ position: 'absolute', top: CONSTANTS.Height / 3 }}>
              <AnimatedPyramidBarGraph targetValue={content?.score} />
            </View>
          </ScrollView>
        </View>
      </LinearGradient>
      {showContent && (
        <RecommendedBasket
          onSkip={_handleSkip}
          onView={_handleViewBasket}
          type={type}
          onRetake={_handleRetakeRisk}
        />
      )}
    </SafeAreaView>
  );
};
export default RiskGrowth;
