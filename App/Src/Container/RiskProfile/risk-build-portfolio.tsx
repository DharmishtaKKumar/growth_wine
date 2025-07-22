/* File : risk-build-portfolio.tsx
 * Description : risk build portfolio screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */

import React, { useEffect } from 'react';
import { View, Text, StatusBar, Image, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';

//manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';
import Images from '../../../Assets/Images';

// Define the parameter types for each screen in the stack
type RootStackParamList = Record<string, undefined>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const RiskBuildPortfolio: React.FC = () => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('risk-growth');
    }, 300); // 5,000 ms = 5 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.paddingHorizontal16, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PRIMARY_COLOR} />

      <View style={[Styles.flexOne, Styles.paddingHorizontal16]}>
        <ScrollView
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
        >
          {/* navigation bar */}
          <View style={[Styles.paddingVertical16, Styles.marginBottom220]}>
            <CustomNavBar navigationEnabled={true} type={1} />
          </View>

          <Image
            source={Images.risk_portfolio_ring}
            style={[Styles.Height120, Styles.Width286, Styles.marginBottom42]}
          />
          <Text
            style={[
              Styles.textAlignCenter,
              Styles.fontSize16,
              Styles.lineHeight20,
              Styles.poppinsSemiBold,
              Styles.colorLightBlack,
            ]}
          >
            Building your portfolio
          </Text>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};
export default RiskBuildPortfolio;
