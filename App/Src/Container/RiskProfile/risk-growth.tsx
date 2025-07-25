import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

//manual imports
import { CONSTANTS, Styles } from '../../../Theme';
import LinearGradient from 'react-native-linear-gradient';
import { RecommendedBasketCard } from '../../Component/Cards';
import { CustomNavBar } from '../../Component/Header';
import { AnimatedPyramidBarGraph } from '../../Component/ProgressBar';
import COLOUR from '../../../Theme/colors';
import { Statusbar } from '../../Component/StatusBar';

const RiskGrowth: React.FC = () => {
  const getColor = (value: number): string => {
    if (value >= 1 && value <= 3) return COLOUR.VIVID_MALACHITE;
    if (value >= 4 && value <= 7) return COLOUR.RIPE_MANGO;
    return COLOUR.PERSIAN_RED;
  };

  const [selectedValue, setSelectedValue] = useState<number | null>(null);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    setSelectedValue(2);
  }, [selectedValue]);

  useEffect(() => {
    setTimeout(() => {
      setShowContent(true);
    }, 1500);
  }, []);

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: '#0F0F0F' }}
      forceInset={CONSTANTS.forceInset}
      edges={['top']}
    >
      <LinearGradient
        colors={['#0F0F0F', '#251641', '#572FA4']}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={{ flex: 1 }}
      >
        {/* status bar */}
        <Statusbar type={3} />

        <View style={[Styles.flexOne]}>
          <ScrollView
            style={{ flex: 1 }}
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
            )}

            <View style={{ position: 'absolute', top: CONSTANTS.Height / 3 }}>
              <AnimatedPyramidBarGraph targetValue={2} />
            </View>
          </ScrollView>
        </View>
      </LinearGradient>
      {showContent && (
        <View style={[Styles.justifyFlexEnd, Styles.positionAbsoluteBottom]}>
          <RecommendedBasketCard />
        </View>
      )}
    </SafeAreaView>
  );
};
export default RiskGrowth;
