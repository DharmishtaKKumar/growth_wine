/*
 *   File : blog-detail.jsx
 *   Author URI : https://evoqins.com
 *   Description : blog detail screen
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  Image,
  ImageBackground,
  TouchableOpacity,
  FlatList,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { BlogCard } from '../../Component/Cards';
import COLOUR from '../../../Theme/colors';
import LinearGradient from 'react-native-linear-gradient';

const TABLE_CONTENT = [
  {
    id: 1,
    name: `Understand Your 'Why'`,
    content:
      'Before setting financial goals, it’s essential to understand the deeper motivation behind them. Whether it’s buying a home, saving for your child’s education, or retiring early — identifying your “why” gives your goals purpose and keeps you committed.',
  },
  {
    id: 2,
    name: 'Start with SMART Goals',
    content:
      'Your goals should be Specific, Measurable, Achievable, Relevant, and Time-bound. Example: Instead of saying “I want to save money,” say “I want to save ₹5 lakhs for a down payment in 2 years.” SMART goals give clarity and direction.',
  },
  {
    id: 3,
    name: 'Break Big Goals into Milestones',
    content:
      'Large financial goals can feel overwhelming. Break them down into smaller, achievable chunks. For instance, if your goal is ₹5 lakhs in 2 years, divide that into monthly or quarterly saving targets — making the journey more manageable and motivating.',
  },
  {
    id: 4,
    name: 'Align Your Budget with Your Goals',
    content:
      'Financial goals only work when your monthly budget supports them. Track your income and expenses to identify where you can cut back and redirect funds toward your goal. Pro tip: Automate your investments (e.g., SIPs) to stay consistent.',
  },
  {
    id: 5,
    name: 'Stay Flexible, but Consistent',
    content:
      'Life is unpredictable — a job change or emergency can affect your financial plans. Adjust your goals if needed, but don’t lose momentum. Being consistent, even with small contributions, builds habits that lead to long-term success.',
  },
  {
    id: 6,
    name: 'Track Progress and Celebrate Wins',
    content:
      'Regularly review your goals. Are you on track? If not, identify what’s holding you back and course-correct. Celebrate milestones — even small ones — to stay motivated and positive throughout your journey.',
  },
  {
    id: 7,
    name: 'Use Tools & Advisors Wisely',
    content:
      'Leverage budgeting apps, goal planners, or financial advisors to simplify the process. Platforms like Growthvine can help you track, plan, and invest smarter toward your financial goals.',
  },
  {
    id: 8,
    name: 'Final Thoughts',
    content:
      'Setting financial goals isn’t just about numbers — it’s about creating the life you want. With a clear purpose, a smart plan, and steady action, you’re already halfway there.',
  },
];

const SHARE_PLATFORMS = [
  {
    id: 1,
    name: 'Twitter',
    icon: Images.twitter,
  },
  {
    id: 2,
    name: 'Instagram',
    icon: Images.instagram,
  },
  {
    id: 3,
    name: 'Facebook',
    icon: Images.facebook,
  },
  {
    id: 4,
    name: 'Whatsapp',
    icon: Images.whatsapp,
  },
];

const BLOG_LIST = [
  {
    id: 1,
    category: 'Investing',
    date: '21 Apr 2025',
    icon: Images.blog_icon_image,
    blogImage: Images.blog1,
    user_name: 'Brad hugue',
    content: 'What Is Risk Appetite and Why It Matters in Investing',
  },
  {
    id: 2,
    category: 'Market & Economy',
    date: '21 Apr 2025',
    icon: Images.blog_icon_image,
    blogImage: Images.blog1,
    user_name: 'Brad hugue',
    content: 'How to Set Realistic Financial Goals (And Actually Achieve Them)',
  },
  {
    id: 3,
    category: 'Financial Planning',
    date: '21 Apr 2025',
    icon: Images.blog_icon_image,
    blogImage: Images.blog1,
    user_name: 'Brad hugue',
    content: '5 Common Mistakes New Investors Make — And How to Avoid Them',
  },
  {
    id: 4,
    category: 'Investing',
    date: '21 Apr 2025',
    icon: Images.blog_icon_image,
    blogImage: Images.blog1,
    user_name: 'Brad hugue',
    content: 'Decoding Mutual Fund Categories: Which One is Right for You?',
  },
];

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the parameter types for each screen in the stack
type BlogDetailListParamList = RouteProp<any, any>;

// Define the type for component props
type BlogDetailRouteProps = {
  route: BlogDetailListParamList;
};

const BlogDetail: React.FC<BlogDetailRouteProps> = () => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  //useRef variables
  const emailRef = useRef<TextInput>(null);

  //useState variables
  const [isBookMark, setIsBookMark] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  //Function to handle the bookmark
  const _handleBookMark = () => {
    setIsBookMark((prev) => !prev);
  };

  // handling blog press
  const _handleBlogCard = async (id: number) => {
    console.log('id', id);
    navigation.navigate('blog-detail');
  };

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle focus
  const _onBlur = () => {
    setFocusId('');
  };

  //Function to handle the subscribe
  const _handleSubscribe = () => {};

  return (
    <SafeAreaView
      style={[Styles.flexOne, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
      <ScrollView
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        style={[Styles.backgroundColorWhite]}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={['#000000', '#000000']}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={[Styles.flexOne]}
        >
          {/* <ImageBackground source={Images.blog1} style={[Styles.flexOne, Styles.Height254, ]}>
          <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PRIMARY_COLOR} />
          <View style={[Styles.paddingTop12, Styles.paddingBottom4, Styles.paddingLeft16]}>
            <View style={[Styles.marginRight16, Styles.row, Styles.spaceBetween]}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={_goBack}
                hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
              >
                <Icon name={'back-arrow'} size={scaleWidth(20)} color={COLORS.WHITE} />
              </TouchableOpacity>
              <TouchableOpacity activeOpacity={0.7} onPress={() => _handleBookMark()}>
                <Icon
                  name={isBookMark ? 'colored_bookmark' : 'bookmark'}
                  size={scaleWidth(16)}
                  style={[
                      Styles.Height24,
                      Styles.Width24]}
                  color={isBookMark ? COLOUR.PRIMARY: COLOUR.WHITE}
                />
              </TouchableOpacity>
            </View>

            <View style={[Styles.paddkingTop72, Styles.alignSelfFlexEnd ]}>
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight14,
                  Styles.colorQuickSilver,
                  Styles.poppinsRegular,
                ]}
              >
                Financial Planning
              </Text>
              <View style={[Styles.paddingVertical8]}>
                <Text
                  style={[
                    Styles.fontSize18,
                    Styles.lineHeight24,
                    Styles.colorWhite,
                    Styles.poppinsSemiBold,
                  ]}
                >
                  How to Set Realistic Financial Goals (And Actually Achieve Them)
                </Text>
              </View>

              <View style={[Styles.row, Styles.alignItemsCenter]}>
                <Image
                  source={Images.blog_icon_image}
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
                  Brad hugue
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
                  21 Apr 2025
                </Text>
              </View>
            </View>
          </View>

        </ImageBackground> */}
          <ImageBackground source={Images.blog1} style={[Styles.flexOne, Styles.Height254]}>
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PRIMARY_COLOR} />

            {/* Main container with space-between layout */}
            <View
              style={[
                Styles.flexOne,
                Styles.spaceBetween,
                Styles.paddingHorizontal16,
                Styles.paddingVertical12,
              ]}
            >
              {/* Navigation bar */}
              <View style={[Styles.row, Styles.spaceBetween]}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={_goBack}
                  hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                >
                  <Icon name={'back-arrow'} size={scaleWidth(20)} color={COLORS.WHITE} />
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={0.7} onPress={() => _handleBookMark()}>
                  <Icon
                    name={isBookMark ? 'colored_bookmark' : 'bookmark'}
                    size={scaleWidth(16)}
                    style={[Styles.Height24, Styles.Width24]}
                    color={isBookMark ? COLOUR.PRIMARY : COLOUR.WHITE}
                  />
                </TouchableOpacity>
              </View>

              {/* Bottom text */}
              <View style={[Styles.marginTop16, Styles.marginBottom16]}>
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorQuickSilver,
                    Styles.poppinsRegular,
                  ]}
                >
                  Financial Planning
                </Text>
                <View style={[Styles.paddingVertical8]}>
                  <Text
                    style={[
                      Styles.fontSize18,
                      Styles.lineHeight24,
                      Styles.colorWhite,
                      Styles.poppinsSemiBold,
                    ]}
                  >
                    How to Set Realistic Financial Goals (And Actually Achieve Them)
                  </Text>
                </View>
                <View style={[Styles.row, Styles.alignItemsCenter]}>
                  <Image
                    source={Images.blog_icon_image}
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
                    Brad hugue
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
                    21 Apr 2025
                  </Text>
                </View>
              </View>
            </View>
          </ImageBackground>
        </LinearGradient>

        <View
          style={[
            Styles.flexGrowOne,
            Styles.backgroundColorWhite,
            Styles.borderTopLeftRadius16,
            Styles.borderTopRightRadius16,
            Styles.padding16,
            Styles.marginTopMinus16,
          ]}
        >
          <Text
            style={[
              Styles.fontSize14,
              Styles.lineHeight18,
              Styles.colorBlack,
              Styles.poppinsMedium,
            ]}
          >
            Table of Contents
          </Text>
          <View
            style={[
              Styles.backgroundColorMagnoliaLight,
              Styles.paddingHorizontal8,
              Styles.paddingBottom16,
              Styles.borderRadius10,
              Styles.marginTop10,
            ]}
          >
            {TABLE_CONTENT.map((item, index) => {
              return (
                <View
                  key={index}
                  style={[Styles.row, Styles.alignItemsCenter, Styles.paddingTop16]}
                >
                  <View
                    style={[
                      Styles.Height4,
                      Styles.Width4,
                      Styles.backgroundPrimaryColor,
                      Styles.borderRadius16,
                      Styles.marginRight6,
                    ]}
                  />
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.colorPrimary,
                      Styles.poppinsMedium,
                    ]}
                  >
                    {item.name}
                  </Text>
                </View>
              );
            })}
          </View>

          <View
            style={[Styles.Height1, Styles.marginVertical16, Styles.backgroundColorPowderPink]}
          />

          <>
            {TABLE_CONTENT.map((item, index) => {
              return (
                <View key={index} style={[Styles.paddingBottom24]}>
                  <Text
                    style={[
                      Styles.fontSize18,
                      Styles.lineHeight22,
                      Styles.colorBlack,
                      Styles.poppinsMedium,
                      Styles.paddingBottom14,
                    ]}
                  >
                    {item.name}
                  </Text>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight18,
                      Styles.colorTextGrey,
                      Styles.poppinsRegular,
                    ]}
                  >
                    {item.content}
                  </Text>
                </View>
              );
            })}
          </>

          <View style={[Styles.Height1, Styles.backgroundColorPowderPink]} />

          <View
            style={[
              Styles.marginTop24,
              Styles.borderWidth1,
              Styles.borderColorAntiFlashWhite,
              Styles.borderRadius16,
              Styles.padding16,
            ]}
          >
            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight18,
                Styles.colorBlack,
                Styles.poppinsMedium,
              ]}
            >
              Share this blog
            </Text>
            <Text
              style={[
                Styles.paddingTop4,
                Styles.fontSize10,
                Styles.lineHeight14,
                Styles.colorTextGrey,
                Styles.poppinsRegular,
              ]}
            >
              If you like this blog share it with your friends
            </Text>

            <View style={[Styles.row, Styles.marginTop12, Styles.marginBottom18]}>
              {SHARE_PLATFORMS.map((item, index) => {
                console.log('item::::', item);

                return (
                  <View key={index} style={[Styles.marginRight12]}>
                    <View
                      style={[
                        Styles.Height34,
                        Styles.Width34,
                        Styles.alignSelfCenter,
                        Styles.justifyCenter,
                        Styles.backgroundColorBrightGray,
                        Styles.borderRadius106,
                      ]}
                    >
                      <TouchableOpacity activeOpacity={0.7} style={[Styles.alignItemsCenter]}>
                        <Image source={item.icon} style={[Styles.HeightWidth18]} />
                      </TouchableOpacity>
                    </View>
                    <View>
                      <Text
                        style={[
                          Styles.fontSize10,
                          Styles.lineHeight16,
                          Styles.poppinsRegular,
                          Styles.colorBlack,
                          Styles.textAlignCenter,
                        ]}
                      >
                        {item.name}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </View>

            <View
              style={[
                Styles.borderWidth05,
                Styles.borderRadius8,
                Styles.borderColorGray,
                Styles.row,
                Styles.spaceBetween,
                Styles.padding12,
                Styles.alignItemsCenter,
              ]}
            >
              <Text
                style={[
                  Styles.fontSize10,
                  Styles.lineHeight14,
                  Styles.colorBlack,
                  Styles.poppinsRegular,
                ]}
              >
                https://t.me/Free_Educational_Resources/525
              </Text>
              <Icon name={'link'} size={scaleWidth(18)} />
            </View>
          </View>

          <View style={[Styles.marginTop16]}>
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight18,
                Styles.colorBlack,
                Styles.poppinsMedium,
              ]}
            >
              Similar Blogs
            </Text>
          </View>

          <View style={[Styles.paddingTop16]}>
            <FlatList
              data={BLOG_LIST}
              bounces={false}
              overScrollMode={'never'}
              keyboardShouldPersistTaps="always"
              showsVerticalScrollIndicator={false}
              style={[Styles.flexGrowOne]}
              keyExtractor={(item, i) => `key-${i}`}
              renderItem={({ item }) => {
                return (
                  <View>
                    <BlogCard
                      border_radius={false}
                      id={item.id}
                      book_mark_icon={false}
                      category={item.category}
                      date={item.date}
                      user_name={item.user_name}
                      user_image={item.icon}
                      blog_image={item.blogImage}
                      content={item.content}
                      onPress={(id) => _handleBlogCard(id)}
                    />
                  </View>
                );
              }}
            />
          </View>

          <View style={[Styles.paddingTop8]}>
            <Text
              style={[
                Styles.fontSize18,
                Styles.lineHeight20,
                Styles.colorBlack,
                Styles.poppinsSemiBold,
              ]}
            >
              Enjoyed the read?
            </Text>
            <View style={[Styles.paddingTop8]}>
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight18,
                  Styles.poppinsRegular,
                  Styles.colorTextGrey,
                ]}
              >
                Join our monthly newsletter for helpful tips on how to run your business smoothly
              </Text>
            </View>

            <View style={[Styles.row, Styles.paddingTop12, Styles.paddingBottom32]}>
              <TextInput
                style={[
                  Styles.backgroundColorWhite,
                  Styles.flexOne,
                  Styles.Height48,
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.borderWidth1,
                  Styles.borderColorLightishGrey,
                  Styles.borderTopLeftRadius5,
                  Styles.borderBottomLeftRadius5,
                  Styles.paddingLeft8,
                  Styles.paddingVertical10,
                ]}
                value={email}
                ref={emailRef}
                placeholder={'Your email'}
                placeholderTextColor={COLORS.LIGHT_GREY}
                caretHidden={true}
                maxLength={50}
                focusId={focusId}
                autoCorrect={false}
                spellCheck={false}
                keyboardType={'default'}
                returnKeyType={'done'}
                allowFontScaling={false}
                autoFocus={true}
                onFocus={() => _onFocusAnimation(email)}
                onBlur={() => _onBlur()}
                onSubmitEditing={() => emailRef.current?.focus()}
                onChangeText={(val: string) => setEmail(val)}
              />

              <TouchableOpacity
                activeOpacity={0.7}
                style={[
                  Styles.backgroundPrimaryColor,
                  Styles.borderTopRightRadius5,
                  Styles.paddingHorizontal16,
                  Styles.paddingVertical12,
                  Styles.borderBottomRightRadius5,
                ]}
                onPress={() => _handleSubscribe()}
              >
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.colorWhite,
                    Styles.poppinsRegular,
                  ]}
                >
                  Subscribe
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default BlogDetail;
