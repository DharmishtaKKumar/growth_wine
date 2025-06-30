/*
 *   File : goal-detail.jsx
 *   Author URI : https://evoqins.com
 *   Description : retirement investment screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  Platform,
  KeyboardAvoidingView,
  Image,
  TextInput,
  ActivityIndicator,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

// manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import LinearGradient from 'react-native-linear-gradient';
import { CustomNavBar } from '../../Component/Header';
import Images from '../../../Assets/Images';
import { AmountInput } from '../../Component/FormElements';

const GoalDetail: React.FC = () => {
  const amountRef = useRef<TextInput>(null);

  const [amount, setAmount] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [amountError, setAmountError] = useState<string>('');

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  return (
    <SafeAreaView style={[Styles.flexOne]} forceInset={CONSTANTS.forceInset}>
      <LinearGradient
        colors={['#0F0F0F', '#251641', '#572FA4']}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={[Styles.flexOne]}
      >
        <ScrollView
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* status bar */}
          <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PRIMARY_COLOR} />

          {/* navigation bar */}
          <View style={[Styles.paddingTop12, Styles.paddingBottom4, Styles.paddingHorizontal16]}>
            <CustomNavBar navigationEnabled={true} type={2} />
          </View>
          <View
            style={[Styles.paddingHorizontal16, Styles.row, Styles.spaceBetween, Styles.center]}
          >
            <View style={[Styles.Width156]}>
              <Text
                style={[
                  Styles.colorWhite,
                  Styles.poppinsMedium,
                  Styles.fontSize16,
                  Styles.lineHeight20,
                ]}
              >
                Invest for your Dream Home
              </Text>
            </View>
            <View>
              <Image source={Images.house} style={[Styles.Height90, Styles.Width134]} />
            </View>
          </View>
          <View
            style={[
              Styles.backgroundColorWhite,
              Styles.borderTopLeftRadius16,
              Styles.borderTopRightRadius16,
              Styles.padding16,
            ]}
          >
            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight20,
                Styles.poppinsMedium,
                Styles.colorBlack,
              ]}
            >
              Enter details
            </Text>
            <View style={[Styles.marginTop16]}>
              <AmountInput
                id="amount"
                label="What’s your dream home budget?"
                value={amount}
                placeHolder="70,00,000"
                autoCapitalize="none"
                focusId={focusId}
                isMandatory={true}
                editable={true}
                inputRef={amountRef}
                returnKeyType="done"
                secureTextEntry={false}
                maxLength={10}
                error={amountError}
                onFocus={() => _onFocusAnimation('phone')}
                onBlur={() => _onBlurAnimation()}
                onSubmitEditing={() => amountRef.current?.focus()}
                onChangeText={(val: string) => setAmount(val)}
                autoCompleteType="off"
              />
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default GoalDetail;
