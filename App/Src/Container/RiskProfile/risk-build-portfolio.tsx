/* File : risk-build-portfolio.tsx
 * Description : risk build portfolio screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */

import React, { useEffect } from 'react';
import { View, Text, StatusBar, Image, ScrollView } from 'react-native';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';

//manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';
import Images from '../../../Assets/Images';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'risk-growth': { data: any };
};

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type RiskBuildProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type RiskBuildProps = {
  route: RiskBuildProp;
};

const RiskBuildPortfolio: React.FC<RiskBuildProps> = (props: RiskBuildProps) => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  // useState variables
  // const [data, setData] = useState<any>({});
  // const [type, setType] = useState<number>(0);

  // useEffect(() => {
  //   if (props.route.params?.data) {
  //     setData(props.route.params?.data);
  //     console.log('data::::', props.route.params?.data);
  //   }
  // }, [props.route.params?.data]);

  useEffect(() => {
    if (props.route.params?.data) {
      if (props.route.params?.type) {
        // console.log('props.route.params?.type', props.route.params?.type);
        const timer = setTimeout(() => {
          navigation.replace('risk-growth', {
            data: props.route.params?.data,
            type: props.route.params?.type,
          });
        }, 300); // 5,000 ms = 5 seconds

        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => {
          navigation.replace('risk-growth', {
            data: props.route.params?.data,
          });
        }, 300); // 5,000 ms = 5 seconds

        return () => clearTimeout(timer);
      }
    }
  }, [props.route.params?.data]);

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
