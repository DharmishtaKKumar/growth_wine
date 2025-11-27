/*
 *   File : risk-profile-card.tsx
 *   Author URI : https://evoqins.com
 *   Description : component for list of risk profile card
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

//manual import
import { Styles } from '../../../Theme';
import BasketCard from './basket-card';
import { FlatList } from 'react-native';
// const CHIP_DATA = [
//   {
//     id: 1,
//     name: 'Tax saver',
//   },
//   {
//     id: 2,
//     name: 'Steady Returns',
//   },
//   {
//     id: 3,
//     name: 'Long Term',
//   },
// ];

type RecommendedBasketProps = {
  onSkip: () => void;
  onViewBasket: (id: number) => void;
  basketData: any;
};

// const RecommendedBasketCard: React.FC<RiskProfileCardProps> = (props: RiskProfileCardProps) => {
const RecommendedBasketCard: React.FC<RecommendedBasketProps> = (props: RecommendedBasketProps) => {
  const [basketData, setBasketData] = useState<any>([]);

  useEffect(() => {
    setBasketData(props.basketData);
  }, [props.basketData]);

  const _handleSkip = () => {
    props.onSkip();
  };
  const _handleViewBasket = (id: number) => {
    props.onViewBasket(id);
  };

  return (
    <View
      style={[
        Styles.Width360,
        Styles.justifyCenter,
        Styles.backgroundColorWhite,
        Styles.paddingVertical16,
        Styles.paddingHorizontal16,
        Styles.borderTopLeftRadius24,
        Styles.borderTopRightRadius24,
      ]}
    >
      <View style={[Styles.row, Styles.justifyCenter]}>
        <View style={[Styles.Width264, Styles.paddingLeft10]}>
          <Text
            style={[
              Styles.poppinsSemiBold,
              Styles.fontSize14,
              Styles.lineHeight20,
              Styles.colorBlack,
            ]}
          >
            Recommended Vines
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => _handleSkip()}
          style={[Styles.paddingRight10]}
        >
          <Text
            style={[
              Styles.poppinsMedium,
              Styles.fontSize12,
              Styles.lineHeight24,
              Styles.underLine,
              Styles.colorLavender,
            ]}
          >
            Skip for now
          </Text>
        </TouchableOpacity>
      </View>

      <Text
        style={[
          Styles.paddingTop4,
          Styles.poppinsRegular,
          Styles.fontSize12,
          Styles.lineHeight16,
          Styles.colorBlack,
        ]}
      >
        We’ve curated an investment basket that aligns with your score.
      </Text>

      {/* <BasketCard
        type={1}
        name={"Tax Buster"}
        image={Images.basket_icon}
        chipData={CHIP_DATA}
        showTag={true}
        description="Designed for risk-takers aiming for higher returns with a long-term horizon."
        returnPercentage="33.71%"
        returnYear="3Y"
        flag="Trending"
        flagImage={Images.fire}
        bgColor="#F8F2FF"
        borderColor="#DAC4E9"
        flagColor="#FFD77B"
        flagShadow="#EABF5C"
        flagTextColor="#CC5612"
        onPress={_handleViewBasket}
      /> */}
      {/* <BasketCard /> */}
      <FlatList
        data={basketData}
        horizontal={true}
        bounces={false}
        overScrollMode="never"
        keyboardShouldPersistTaps="always"
        showsVerticalScrollIndicator={false}
        keyExtractor={(item, index) => `key-${index}`}
        contentContainerStyle={[Styles.marginBottom16]}
        renderItem={({ item, index }) => {
          return (
            <View style={[Styles.Width328, Styles.marginRight8]}>
              <BasketCard
                index={index}
                name={item.name}
                image={item.image}
                description={item.description}
                showTag={item.is_flag}
                flag={item.flag} // flag type specific required
                flagImage={item.flag_image} // pending
                returnPercentage={`${item.return_percentage}%`}
                returnYear={item.return_year}
                chipData={item.features}
                // bgColor={item.background_color}
                // borderColor={item.border_color}
                flagColor={item.flag_color} // pending
                flagShadow={item.flag_shadow_color} // pending
                flagTextColor={item.flag_text_color} // pending
                onPress={() => _handleViewBasket(item.basket_id ?? item.basket_style_id)}
              />
            </View>
          );
        }}
      />
    </View>
  );
};
export default RecommendedBasketCard;
