/*
 *   File : blog-card.tsx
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
import Images from '../../../Assets/Images';

type BlogCardProps = {
  id: number;
  category?: string;
  //   blog_title: string;
  date: string;
  user_name: string;
  user_image: string;
  blog_image: string;
  content: string;
  onPress: () => void;
};

const BlogCard: React.FC<BlogCardProps> = (props: BlogCardProps) => {
  //Function to handle the select card
  const _handlePress = (id: number) => {
    props.onPress(id);
  };

  return (
    <TouchableOpacity
      activeOpacity={0.6}
      style={[
        Styles.borderWidth1,
        Styles.borderColorLightPurple,
        Styles.paddingVertical10,
        Styles.paddingHorizontal8,
        Styles.backgroundColorWhite,
        Styles.borderRadius16,
        Styles.marginBottom8,
      ]}
      onPress={() => _handlePress(props.id)}
    >
      <View style={[Styles.row]}>
        <Image
          source={props.blog_image}
          style={[Styles.Height80, Styles.Width80, Styles.borderRadius8]}
        />

        <View style={[Styles.marginLeft8, Styles.marginRight70]}>
          <Text
            style={[
              Styles.fontSize10,
              Styles.lineHeight14,
              Styles.poppinsRegular,
              Styles.colorGraniteGray,
            ]}
          >
            {props.category}
          </Text>
          <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginVertical8]}>
            <Image
              source={props.user_image}
              style={[Styles.Height14, Styles.Width14, Styles.marginRight2]}
            />
            <Text
              style={[
                Styles.fontSize10,
                Styles.lineHeight14,
                Styles.poppinsRegular,
                Styles.colorGraniteGray,
              ]}
            >
              {props.user_name}
            </Text>
            <View
              style={[
                Styles.Height4,
                Styles.Width4,
                Styles.backgroundColorGraniteGray,
                Styles.borderRadius16,
                Styles.marginHorizontal4,
              ]}
            />
            <Text
              style={[
                Styles.fontSize10,
                Styles.lineHeight14,
                Styles.poppinsRegular,
                Styles.colorGraniteGray,
              ]}
            >
              {props.date}
            </Text>
          </View>

          <Text
            style={[
              Styles.fontSize12,
              Styles.lineHeight18,
              Styles.colorBlack,
              Styles.poppinsMedium,
            ]}
          >
            {props.content}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};
export default BlogCard;
