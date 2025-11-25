/* File : basket-list.tsx
 * Description :bakset list screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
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

const BasketList: React.FC = () => {
  // useNavigation
  const navigation = useNavigation<NavigationType>();

  const isFocused = useIsFocused();

  // useState variable
  const [basketList, setBasketList] = useState<any>([]);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [pageNum, setPageNum] = useState<number>(1);
  const [footerLoader, setFooterLoader] = useState<boolean>(false);
  const [endReached, setEndReached] = useState<boolean>(false);

  useEffect(() => {
    if (isFocused) {
      setScreenLoader(true);
      setPageNum(1);
      setEndReached(false);
      _getBasketList(1);
      console.log('triggered api call !!!');
    }
  }, [isFocused]);

  // Function - handle view basket
  const _handleViewBasket = (item: any) => {
    navigation.navigate('basket-detail', { data: item, basketId: item.basket_style_id });
    console.log('item:::', item);
  };

  // handling the pagination
  const _handlePagination = (page_num: number) => {
    if (footerLoader == false && endReached == false) {
      setFooterLoader(true);
      _getBasketList(page_num);
      setPageNum(page_num);
    }
  };

  // API Function - getBasketList
  async function _getBasketList(page_num: number) {
    const get = false;
    const api = 'goal/list-basket';
    const token = null;
    const params = {
      page_num: page_num,
      page_size: 10,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), JSON.stringify(params));
      if (response.status_code == 200) {
        const data = response?.data;
        if (data?.total_count == 0) {
          setEndReached(true);
          setBasketList([]);
        } else {
          if (page_num == 1) {
            setBasketList([...data.baskets]);
          } else if (page_num > data.total_page) {
            setEndReached(true);
          } else {
            setBasketList([...basketList, ...data.baskets]);
          }
        }
      } else if (response.status_code == 400) {
        setEndReached(true);
        if (page_num == 1) {
          setBasketList([]);
        }
      } else {
        setEndReached(true);
      }
      setScreenLoader(false);
      setFooterLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setScreenLoader(false);
    }
  }

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorDark]} edges={['top']}>
      <View style={[Styles.backgroundColorWhite, Styles.flexOne]}>
        <Statusbar type={1} />
        {/* <ScrollView
          style={[Styles.flexOne, Styles.padding16]}
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[Styles.flexGrowOne]}
        > */}
        <View style={[Styles.flexGrowOne, Styles.padding16]}>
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
                          name={item?.name}
                          image={item?.image}
                          description={item?.description}
                          showTag={item.is_flag}
                          flag={item?.flag}
                          flagImage={item?.flag_image}
                          returnPercentage={`${item?.return_percentage}%`}
                          returnYear={`${item?.return_year} Past`}
                          chipData={item?.features}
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
                  onEndReached={() => {
                    _handlePagination(pageNum + 1);
                  }}
                  ListFooterComponent={() => {
                    return (
                      <>
                        {footerLoader == true && (
                          <View style={[Styles.marginBottom24]}>
                            <ScreenLoader type={2} />
                          </View>
                        )}
                      </>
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
        </View>

        {/* </ScrollView> */}
      </View>
    </SafeAreaView>
  );
};

export default BasketList;
