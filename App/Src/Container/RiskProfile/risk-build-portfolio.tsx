import React from 'react';
import { View, Text, StatusBar, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';

const RiskBuildPortfolio: React.FC = () => {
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
          showsVerticalScrollIndicator={false}
        >
          {/* navigation bar */}
          <View style={[Styles.paddingVertical16]}>
            <CustomNavBar navigationEnabled={true} type={2} />
          </View>
          <Text
            style={[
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
