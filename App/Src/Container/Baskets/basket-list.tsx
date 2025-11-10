/* File : basket-list.tsx
 * Description :bakset list screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { FlatList } from 'react-native';

// manual import
import { Styles } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';
import { BasketCard } from '../../Component/Cards';
import { Statusbar } from '../../Component/Statusbar';
import { Service } from '../../../Service';
import { EmptyList, ScreenLoader } from '../../Component/Others';

// define types
type RootStackParamList = {
  'basket-detail': { data: any; basketId: number };
};

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

// const BASKET_LIST = [
//   {
//     id: 1,
//     name: 'Tax Buster',
//     image: Images.basket_icon,
//     description: 'Designed for risk-takers aiming for higher returns with a long-term horizon.',
//     returns_percentage: '33.71%',
//     return_year: '3Y',
//     is_flag: true,
//     flag: 'Trending',
//     flag_image: Images.fire,
//     background_color: '#F8F2FF',
//     border_color: '#DAC4E9',
//     flag_color: '#FFD77B',
//     flag_shadow_color: '#EABF5C',
//     flag_text_color: '#CC5612',
//     properties: [
//       {
//         id: 1,
//         name: 'Tax saver',
//       },
//       {
//         id: 2,
//         name: 'Steady Returns',
//       },
//       {
//         id: 3,
//         name: 'Long Term',
//       },
//     ],
//   },
//   {
//     id: 2,
//     name: 'Slow & Sure',
//     image: Images.portfolio_1,
//     description:
//       'Built for consistent monthly investments to help you stay on track with your goals.',
//     returns_percentage: '31.44%',
//     return_year: '3Y',
//     is_flag: true,
//     flag: 'Featured',
//     flag_image: Images.star,
//     background_color: '#F0F6FF',
//     border_color: '#CFD2ED',
//     flag_color: '#7BA2FF',
//     flag_shadow_color: '#5C82EA',
//     flag_text_color: '#E9F0FF',
//     properties: [
//       {
//         id: 1,
//         name: 'Low Risk',
//       },
//       {
//         id: 2,
//         name: 'SIP-Ready',
//       },
//       {
//         id: 3,
//         name: 'Stress Free',
//       },
//     ],
//   },
//   {
//     id: 3,
//     name: 'Smart investment',
//     image: Images.basket_icon,
//     description:
//       'Lorem ipsum dolor sit amet consectetur. Neque turpis pellentesque at pharetra malesuada.',
//     returns_percentage: '36.44%',
//     return_year: '3Y',
//     is_flag: true,
//     flag: 'Must have',
//     flag_image: Images.verify,
//     background_color: '#EEFFFA',
//     border_color: '#D1EBE1',
//     flag_color: '#13C993',
//     flag_shadow_color: '#12B181',
//     flag_text_color: '#E9F0FF',
//     properties: [
//       {
//         id: 1,
//         name: 'Growth Focused',
//       },
//       {
//         id: 2,
//         name: 'Smart Picks',
//       },
//       {
//         id: 3,
//         name: 'Wealth Builder',
//       },
//     ],
//   },
//   {
//     id: 4,
//     name: 'Easy Climb',
//     image: Images.portfolio_1,
//     description:
//       'Prioritizes safety and stable returns — ideal for cautious investors or short-term goals.',
//     returns_percentage: '23.14%',
//     return_year: '3Y',
//     is_flag: false,
//     flag: '',
//     background_color: '#FEFFF2',
//     border_color: '#E7E9C4',
//     flag_color: '',
//     flag_shadow_color: '',
//     properties: [
//       {
//         id: 1,
//         name: 'Low Risk',
//       },
//       {
//         id: 2,
//         name: 'Conservative',
//       },
//       {
//         id: 3,
//         name: 'Capital Protection',
//       },
//     ],
//   },
// ];

const BasketList: React.FC = () => {
  // useNavigation
  const navigation = useNavigation<NavigationType>();

  const isFocused = useIsFocused();

  // useState variable
  const [basketList, setBasketList] = useState([]);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);

  useEffect(() => {
    setScreenLoader(true);
    _getBasketList();
  }, [isFocused]);

  // Function - handle view basket
  const _handleViewBasket = (item: any) => {
    navigation.navigate('basket-detail', { data: item, basketId: item.investment_type_id });
    console.log('item:::', item);
  };

  // API Function - getBasketList
  async function _getBasketList() {
    const get = false;
    const api = 'goal/list-basket';
    const token = null;
    const params = {
      page_num: 1,
      page_size: 10,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), JSON.stringify(params));
      if (response.status_code == 200) {
        setBasketList(response?.data?.basket);
      } else {
        setBasketList([]);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setScreenLoader(false);
    }
  }

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorDark]} edges={['top']}>
      <View style={[Styles.backgroundColorWhite, Styles.flexOne]}>
        <Statusbar type={1} />
        <ScrollView
          style={[Styles.flexOne, Styles.padding16]}
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[Styles.flexGrowOne]}
        >
          <CustomNavBar type={1} navigationEnabled={false} title="Invest in Vines" />

          {screenLoader == true ? (
            <ScreenLoader type={2} />
          ) : (
            <>
              {/* <BasketCard /> */}
              {basketList?.length > 0 ? (
                <FlatList
                  data={basketList}
                  bounces={false}
                  overScrollMode="never"
                  keyboardShouldPersistTaps="always"
                  showsVerticalScrollIndicator={false}
                  keyExtractor={(item, index) => `key-${index}`}
                  contentContainerStyle={[Styles.marginBottom16]}
                  renderItem={({ item, index }) => {
                    return (
                      <View style={[]}>
                        <BasketCard
                          index={index}
                          name={item?.basket_name}
                          image={item?.basket_icon}
                          description={item?.basket_description}
                          showTag={item.is_flag}
                          flag={item?.flag}
                          flagImage={item?.flag_image}
                          returnPercentage={`${item?.basket_returns}%`}
                          returnYear={`${item?.basket_returns_year} Past`}
                          chipData={item?.suitable_for}
                          // bgColor={item.background_color}
                          // borderColor={item.border_color}
                          flagColor={item?.flag_color}
                          flagShadow={item?.flag_shadow_color}
                          flagTextColor={item?.flag_text_color}
                          onPress={() => _handleViewBasket(item)}
                        />
                      </View>
                    );
                  }}
                />
              ) : (
                <View style={[Styles.FullHeight]}>
                  <EmptyList title="No data found" />
                </View>
              )}
            </>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default BasketList;
