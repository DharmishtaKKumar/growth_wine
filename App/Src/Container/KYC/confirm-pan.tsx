/* File : confirm-pan.tsx
 * Description :confirm pan screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp, useNavigation } from '@react-navigation/native';

// manual import
import { CONSTANTS, Styles } from '../../../Theme';
import { Statusbar } from '../../Component/Statusbar';
import { CustomNavBar } from '../../Component/Header';
import { PrimaryButton } from '../../Component/Button';
import Images from '../../../Assets/Images';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'kyc-summary': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type PanDataProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type PanDataRouteProps = {
  route: PanDataProp;
};

const ConfirmPan: React.FC<PanDataRouteProps> = (props: PanDataRouteProps) => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // useState variables
  const [data, setData] = useState<any>({});

  useEffect(() => {
    if (props?.route?.params?.data) {
      setData(props?.route?.params?.data);
    }
  }, [props?.route?.params?.data]);

  // Function - handle next
  const _handleNext = () => {
    navigation.replace('kyc-summary');
  };
  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
      forceInsets={CONSTANTS.forceInset}
    >
      <Statusbar type={1} />
      <View style={[Styles.paddingHorizontal16, Styles.paddingTop8]}>
        <CustomNavBar navigationEnabled={true} type={1} title="Account Setup" />
      </View>
      <ScrollView
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        overScrollMode="never"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[Styles.paddingHorizontal16, Styles.paddingBottom16]}
      >
        {/* <CustomNavBar navigationEnabled={true} type={1} /> */}
        <Text
          style={[
            Styles.poppinsMedium,
            Styles.fontSize16,
            Styles.lineHeight20,
            Styles.colorBlack,
            Styles.marginBottom4,
          ]}
        >
          Confirm your PAN details
        </Text>
        <Text
          style={[
            Styles.poppinsRegular,
            Styles.fontSize14,
            Styles.lineHeight20,
            Styles.colorGraniteGray,
            Styles.marginBottom34,
          ]}
        >
          Auto fetched from Digilocker
        </Text>
        <View style={[Styles.alignItemsCenter]}>
          <ImageBackground
            source={Images.pan}
            style={[Styles.Width312, Styles.Height180, Styles.padding16, Styles.justifyFlexEnd]}
          >
            <View style={[]}>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize12,
                  Styles.lineHeight12,
                  Styles.colorTextBlack,
                  Styles.marginBottom16,
                ]}
              >
                {data?.name_on_pan}
              </Text>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize12,
                  Styles.lineHeight12,
                  Styles.colorTextBlack,
                  Styles.marginBottom24,
                ]}
              >
                {data?.date_of_birth}
              </Text>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize16,
                  Styles.lineHeight18,
                  Styles.colorTextBlack,
                ]}
              >
                {data?.pan_masked}
              </Text>
            </View>
          </ImageBackground>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize10,
              Styles.lineHeight16,
              Styles.colorTextBlack,
              Styles.marginTop12,
            ]}
          >
            Make sure all details are correct
          </Text>
        </View>
      </ScrollView>
      <View style={[Styles.margin16]}>
        <PrimaryButton
          type={1}
          loading={false}
          isDisabled={false}
          card={false}
          label="Next"
          onPress={_handleNext}
        />
      </View>
    </SafeAreaView>
  );
};

export default ConfirmPan;
