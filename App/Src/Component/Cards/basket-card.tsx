/*
 *   File : basket-card.tsx
 *   Author URI : https://evoqins.com
 *   Description : component for list of basket card
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';

//manual import
import { COLORS, Styles } from '../../../Theme';
import { BasketChip } from '../Chips';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

const BASKET_COLORS = [
  { id: 1, background_color: '#F8F2FF', border_color: '#DAC4E9' },
  { id: 2, background_color: '#F0F6FF', border_color: '#CFD2ED' },
  { id: 3, background_color: '#EEFFFA', border_color: '#D1EBE1' },
  { id: 4, background_color: '#FEFFF2', border_color: '#E7E9C4' },
];

type BasketCardProps = {
  index: number;
  name: string;
  image?: any;
  flag: string;
  flagImage: any;
  chipData: any;
  description: string;
  returnYear: string;
  showTag: boolean;
  returnPercentage: string;
  bgColor: string;
  borderColor: string;
  flagColor: string;
  flagShadow: string;
  type?: number;
  flagTextColor: any;
  isStack: boolean;
  onPress: () => void;
};

const BasketCard: React.FC<BasketCardProps> = (props: BasketCardProps) => {
  // useState variables
  const [chipData, setChipData] = useState<any>([]);

  // pick colors by index
  const colorIndex = props.index !== undefined ? props.index % BASKET_COLORS.length : 0;
  const cardColors = BASKET_COLORS[colorIndex];

  useEffect(() => {
    if (props.chipData && Array.isArray(props.chipData)) {
      setChipData(props.chipData);
    } else {
      setChipData([]);
    }
  }, [props.chipData]);

  const _handleViewBasket = () => {
    // signIn();
    props.onPress?.();
  };
  return (
    <View>
      {props.showTag == true && (
        <View
          style={[
            Styles.alignSelfFlexEnd,
            Styles.marginRight60,
            Styles.Width25,
            Styles.borderTopLeftRadius14,
            Styles.Height22,
            { backgroundColor: props.flagShadow },
            Styles.marginBottomMinus29,
          ]}
        />
      )}

      <View
        style={[
          Styles.paddingTop12,
          Styles.marginVertical16,
          { backgroundColor: cardColors.background_color },
          { borderColor: cardColors.border_color },
          Styles.borderRadius16,
          Styles.borderWidth1,
          props.isStack && Styles.Width306,
          Styles.Height168,
        ]}
      >
        {props.showTag == true && (
          <View
            style={[
              Styles.alignSelfFlexEnd,
              Styles.marginTopMinus23,
              { marginRight: props.type == 1 ? -1 : -6 },
            ]}
          >
            <View
              style={[
                Styles.rowCenter,
                { backgroundColor: props.flagColor },
                Styles.paddingVertical4,
                Styles.paddingHorizontal8,
                Styles.borderBottomLeftRadius8,
                Styles.borderTopLeftRadius4,
                Styles.cardShadow,
              ]}
            >
              <Image
                source={props.flagImage}
                style={[Styles.Height12, Styles.Width12, Styles.marginRight2]}
              />
              <Text
                style={[
                  Styles.fontSize10,
                  Styles.lineHeight16,
                  Styles.poppinsMedium,
                  { color: props.flagTextColor },
                ]}
              >
                {props.flag}
              </Text>
            </View>
          </View>
        )}
        <View style={[Styles.rowCenter, Styles.marginBottom12]}>
          <View
            style={[
              Styles.HeightWidth44,
              Styles.backgroundColorWhite,
              Styles.marginLeft12,
              Styles.marginRight6,
              Styles.borderRadius40,
              Styles.center,
            ]}
          >
            <Image
              source={{ uri: props.image }}
              style={[Styles.Height40, Styles.Width40, Styles.resizeModeContain]}
            />
          </View>

          <View>
            <Text
              style={[
                Styles.poppinsSemiBold,
                Styles.fontSize14,
                Styles.lineHeight18,
                Styles.colorPureBlack,
                Styles.marginBottom8,
              ]}
            >
              {props.name}
            </Text>
            <View style={[]}>
              <BasketChip data={chipData} />
            </View>
          </View>
        </View>
        <Text
          style={[
            Styles.poppinsRegular,
            Styles.fontSize10,
            Styles.lineHeight16,
            Styles.colorBlack,
            Styles.paddingHorizontal16,
          ]}
        >
          {props.description}
        </Text>
        <View style={[Styles.rowSpaceCenter, Styles.paddingVertical16, Styles.paddingHorizontal12]}>
          <View>
            <Text
              style={[
                Styles.poppinsSemiBold,
                Styles.fontSize16,
                Styles.lineHeight20,
                Styles.colorSuccessGreen,
              ]}
            >
              {props.returnPercentage}
            </Text>
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize10,
                Styles.lineHeight12,
                Styles.colorBlack,
                Styles.marginTop2,
              ]}
            >
              {props.returnYear} returns
            </Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.8}
            style={[Styles.rowCenter]}
            onPress={_handleViewBasket}
          >
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize12,
                Styles.lineHeight24,
                Styles.colorPrimary,
                Styles.marginRight4,
              ]}
            >
              View basket
            </Text>
            <Icon name="right-arrow" size={scaleWidth(12)} color={COLORS.PRIMARY} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
export default BasketCard;
