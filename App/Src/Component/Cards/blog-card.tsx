/*
 *   File : blog-card.tsx
 *   Author URI : https://evoqins.com
 *   Description : component for list of basket card
 *   Integrations : null
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, Image } from 'react-native';

//manual import
import { Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';
import COLOUR from '../../../Theme/colors';
import { scaleWidth } from '../../../Helper/responsive';

type BlogCardProps = {
  id: number;
  category?: string;
  date: string;
  book_mark_icon: boolean;
  border_radius: boolean;
  user_name: string;
  user_image: string;
  blog_image: string;
  content: string;
};

const BlogCard: React.FC<BlogCardProps> = (props: BlogCardProps) => {
  return (
    <View
      style={[
        Styles.paddingVertical10,
        Styles.paddingHorizontal8,
        Styles.backgroundColorWhite,
        props.border_radius == true && [
          Styles.borderRadius16,
          Styles.borderWidth1,
          Styles.borderColorLightPurple,
        ],
        Styles.marginBottom8,
      ]}
    >
      <View style={[Styles.row]}>
        <Image
          source={{ uri: props.blog_image }}
          style={[Styles.Height80, Styles.Width80, Styles.borderRadius8, Styles.resizeModeContain]}
        />

        <View style={[Styles.flexOne, Styles.marginLeft8]}>
          <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween]}>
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
            {props.book_mark_icon == true && (
              <Icon name={'colored_bookmark'} size={scaleWidth(16)} color={COLOUR.PRIMARY} />
            )}
          </View>

          {props.border_radius == true ? (
            <>
              <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginVertical8]}>
                <Image
                  source={{ uri: props.user_image }}
                  style={[
                    Styles.Height14,
                    Styles.Width14,
                    Styles.marginRight2,
                    Styles.borderRadius32,
                    Styles.borderRadius32,
                    Styles.resizeModeContain,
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
            </>
          ) : (
            <>
              <View style={[Styles.paddingTop8]}>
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

              <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginVertical8]}>
                <Image
                  source={{ uri: props.user_image }}
                  style={[
                    Styles.Height14,
                    Styles.Width14,
                    Styles.marginRight2,
                    Styles.resizeModeContain,
                    Styles.borderRadius32,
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
            </>
          )}
        </View>
      </View>
    </View>
  );
};
export default BlogCard;
