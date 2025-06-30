import React from 'react';
import { View, Text, StatusBar, SafeAreaView, Image, ImageBackground } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

//manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import LinearGradient from 'react-native-linear-gradient';
import Images from '../../../Assets/Images';
import { RiskProfileCard } from '../../Component/Cards';

// Define the parameter types for each screen in the stack
type RootStackParamList = Record<string, undefined>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const StartYourRisk: React.FC = () => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  const _handleContinue = () => {
    navigation.navigate('risk-question');
  };

  return (
    <SafeAreaView style={[Styles.flexOne]} forceInset={CONSTANTS.forceInset}>
      <LinearGradient
        colors={['#0F0F0F', '#251641', '#572FA4']}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={[Styles.flexOne]}
      >
        <ImageBackground source={Images.screen_background} style={[Styles.flexOne]}>
          {/* status bar */}
          <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PRIMARY_COLOR} />

          <View style={[Styles.margin16]}>
            <Text
              style={[
                Styles.colorWhite,
                Styles.poppinsMedium,
                Styles.fontSize16,
                Styles.lineHeight20,
              ]}
            >
              Risk Profiling
            </Text>
            <View style={[]}>
              <Image
                source={Images.risk_profile_logo}
                style={[Styles.marginTop54, Styles.Width330, Styles.Height288]}
              />
            </View>
          </View>
        </ImageBackground>
      </LinearGradient>
      <View style={[Styles.justifyFlexEnd, Styles.positionAbsoluteBottom, { width: '100%' }]}>
        <RiskProfileCard onSubmit={_handleContinue} />
      </View>
    </SafeAreaView>
  );
};

export default StartYourRisk;
