/*
 *   File : manage-bank.tsx
 *   Author URI : https://evoqins.com
 *   Description : manage bank screen
 *   Integrations :nil
 *   Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, FlatList, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useIsFocused, useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../../Component/Button';
import { Statusbar } from '../../Component/Statusbar';
import { Service } from '../../../Service';
import { EmptyList, ScreenLoader } from '../../Component/Others';

// define types
type RootStackParamList = {
  'bank-detail': { id: number; delete: boolean };
  'add-new-bank': undefined;
};

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

// const BANK_LIST = [
//   {
//     id: 1,
//     name: 'Federal Bank - 6542',
//     image: Images.federal,
//     is_primary: true,
//   },
//   {
//     id: 2,
//     name: 'IDBI Bank - 4621',
//     image: Images.idbi,
//   },
//   {
//     id: 3,
//     name: 'Federal Bank - 4448',
//     image: Images.federal,
//   },
// ];

const ManageBank: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // useIsFocused variable
  const isFocused = useIsFocused();

  // useState variables
  const [bankList, setBankList] = useState<any>([]);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [deleteBank, setDeleteBank] = useState<boolean>(true);

  useEffect(() => {
    _listBank();
  }, [isFocused]);

  // Function - handle bank detail
  const _handleBankDetail = (id: number) => {
    navigation.navigate('bank-detail', { id: id, delete: deleteBank });
  };

  // Function - handle add bank
  const _handleAddBank = () => {
    navigation.navigate('add-new-bank');
  };

  // API Function - list bank
  async function _listBank() {
    const get = true;
    const api = 'profile/bank/list';
    const token = null;
    const params = null;
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response));
      if (response?.status_code == 200) {
        setBankList(response?.data);
        if (response?.data?.length > 1) {
          setDeleteBank(true);
        } else {
          setDeleteBank(false);
        }
      } else {
        setBankList([]);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setScreenLoader(false);
    }
  }

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
      <Statusbar type={1} />
      <ScrollView
        style={[Styles.flexOne, Styles.paddingVertical16]}
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        overScrollMode="never"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          //   Styles.flexGrowOne,
          Styles.paddingHorizontal16,
          Styles.paddingBottom50,
        ]}
      >
        <CustomNavBar type={1} navigationEnabled={true} title="Manage Bank" />
        {screenLoader == true ? (
          <View style={[Styles.Height545, Styles.center]}>
            <ScreenLoader type={2} />
          </View>
        ) : (
          <View>
            {bankList?.length > 0 ? (
              <FlatList
                data={bankList}
                bounces={false}
                overScrollMode="never"
                keyboardShouldPersistTaps="always"
                showsVerticalScrollIndicator={false}
                keyExtractor={(item, index) => `key-${index}`}
                contentContainerStyle={[Styles.marginTop16, Styles.marginBottom8]}
                renderItem={({ item }) => {
                  return (
                    <View
                      style={[
                        Styles.padding16,
                        Styles.paddingVertical18,
                        Styles.borderWidth1,
                        Styles.borderRadius16,
                        Styles.borderColorAmericanSilver,
                        Styles.marginBottom16,
                      ]}
                    >
                      <TouchableOpacity
                        activeOpacity={0.8}
                        style={[Styles.rowSpaceCenter]}
                        onPress={() => _handleBankDetail(item?.id)}
                      >
                        <View style={[Styles.rowCenter]}>
                          <Image
                            source={{ uri: item?.image }}
                            style={[
                              Styles.HeightWidth28,
                              Styles.borderRadius82,
                              Styles.marginRight18,
                            ]}
                          />
                          <Text
                            style={[
                              Styles.poppinsRegular,
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.colorPureBlack,
                              Styles.marginRight8,
                            ]}
                          >
                            {item?.name}
                          </Text>
                          {item?.primary && (
                            <View
                              style={[
                                Styles.paddingHorizontal4,
                                Styles.backgroundColorMacaroni,
                                Styles.borderRadius4,
                              ]}
                            >
                              <Text
                                style={[
                                  Styles.poppinsMedium,
                                  Styles.fontSize10,
                                  Styles.lineHeight16,
                                  Styles.colorBlack,
                                ]}
                              >
                                Primary
                              </Text>
                            </View>
                          )}
                        </View>
                        <Icon name="right-arrow" size={scaleWidth(20)} color={COLORS.PRIMARY} />
                      </TouchableOpacity>
                    </View>
                  );
                }}
              />
            ) : (
              <View style={[Styles.Height545]}>
                <EmptyList title="No bank found" />
              </View>
            )}

            {/* <View style={[Styles.backgroundColorRed]}>
              <PrimaryButton
                type={1}
                isDisabled={false}
                loading={false}
                card={false}
                label="Add bank account"
                onPress={_handleAddBank}
              />
            </View> */}
          </View>
        )}
      </ScrollView>
      {bankList?.length < 3 && (
        <View style={[Styles.margin16]}>
          <PrimaryButton
            type={1}
            isDisabled={false}
            loading={false}
            card={false}
            label="Add bank account"
            onPress={_handleAddBank}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

export default ManageBank;
