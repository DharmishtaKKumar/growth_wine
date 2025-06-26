import React from 'react';
import { View, Text, StatusBar, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { scaleWidth } from '../../../Helper/responsive';

//manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import LinearGradient from 'react-native-linear-gradient';
import { RecommendedBasketCard } from '../../Component/Cards';
import { CustomNavBar } from '../../Component/Header';
import { AnimatedPyramidBarGraph } from '../../Component/ProgressBar';

// Define the parameter types for each screen in the stack
type RootStackParamList = Record<string, undefined>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const RiskGrowth: React.FC = () => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  const _handleContinue = () => {
    navigation.navigate('risk-question');
  };

  return (
    <SafeAreaView style={{ flex: 1 }} forceInset={CONSTANTS.forceInset}>
      <LinearGradient
        colors={['#0F0F0F', '#251641', '#572FA4']}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={{ flex: 1 }}
      >
        {/* status bar */}
        <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PRIMARY_COLOR} />

        <View style={[Styles.flexOne]}>
          <ScrollView
            style={{ flex: 1 }}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
          >
            {/* navigation bar */}
            <View style={[Styles.paddingVertical16, Styles.paddingHorizontal16]}>
              <CustomNavBar navigationEnabled={true} type={2} />
            </View>

            <View style={[]}>
              <Text
                style={[
                  Styles.fontSize32,
                  Styles.paddingHorizontal90,
                  Styles.lineHeight40,
                  Styles.poppinsBold,
                  Styles.colorWhite,
                  Styles.textAlignCenter,
                ]}
              >
                GO FOR GROWTH
              </Text>
              <View style={[Styles.paddingHorizontal40, Styles.paddingTop20]}>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize14,
                    Styles.lineHeight22,
                    Styles.colorWhite,
                    Styles.textAlignCenter,
                  ]}
                >
                  {`Your Very Aggressive risk profile indicates you're aiming for high growth.`}
                </Text>
              </View>
            </View>

            <View>
              <AnimatedPyramidBarGraph targetValue={2} />
            </View>
          </ScrollView>
        </View>
      </LinearGradient>
      <View style={[Styles.justifyFlexEnd, Styles.positionAbsoluteBottom]}>
        <RecommendedBasketCard />
      </View>
    </SafeAreaView>
  );
};
export default RiskGrowth;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // padding: scaleWidth(16),
  },
  // progressBarStyle:{
  //   marginRight: -scaleWidth(7)
  // },
  subHeading: {
    fontFamily: CONSTANTS.Fonts.regular,
    fontSize: scaleWidth(14),
    lineHeight: scaleWidth(22),
    color: COLORS.WHITE,
    paddingHorizontal: scaleWidth(40),
    textAlign: 'center',
  },
});
