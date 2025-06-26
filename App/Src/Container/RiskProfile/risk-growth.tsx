import React, { useEffect, useState } from 'react';
import { View, Text, StatusBar, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';

//manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import LinearGradient from 'react-native-linear-gradient';
import { RecommendedBasketCard } from '../../Component/Cards';
import { CustomNavBar } from '../../Component/Header';
import { AnimatedPyramidBarGraph } from '../../Component/ProgressBar';
import COLOUR from '../../../Theme/colors';

// Define the parameter types for each screen in the stack
type RootStackParamList = Record<string, undefined>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const RiskGrowth: React.FC = () => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  const getColor = (value: number): string => {
    if (value >= 1 && value <= 3) return COLOUR.VIVID_MALACHITE;
    if (value >= 4 && value <= 7) return COLOUR.RIPE_MANGO;
    return COLOUR.PERSIAN_RED;
  };

  const [selectedValue, setSelectedValue] = useState<number | null>(null);

  useEffect(() => {
    setSelectedValue(2);
  }, [selectedValue]);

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
                    Very Aggressive{' '}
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
                    {`risk profile indicates you're aiming for high growth.`}
                  </Text>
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
