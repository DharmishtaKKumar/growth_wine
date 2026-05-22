/*
 *   File : blog-detail.jsx
 *   Author URI : https://evoqins.com
 *   Description : blog detail screen
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  ImageBackground,
  TouchableOpacity,
  FlatList,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import LinearGradient from 'react-native-linear-gradient';
import { Linking, Share } from 'react-native';

// manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { BlogCard } from '../../Component/Cards';
import COLOUR from '../../../Theme/colors';
import { Statusbar } from '../../Component/Statusbar';
import { Service } from '../../../Service';
import { ScreenLoader } from '../../Component/Others';
import Toast from 'react-native-toast-message';
import { _copyToClipboard } from '../../../Helper';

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
      'Large financial goals can feel overwhelming. Break them down into smaller, achievable chunks.\nFor instance, if your goal is ₹5 lakhs in 2 years, divide that into monthly or quarterly saving targets — making the journey more manageable and motivating.',
  },
  {
    id: 4,
    name: 'Align Your Budget with Your Goals',
    content:
      'Financial goals only work when your monthly budget supports them. Track your income and expenses to identify where you can cut back and redirect funds toward your goal.\nPro tip: Automate your investments (e.g., SIPs) to stay consistent.',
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
    type: 'twitter',
  },
  {
    id: 2,
    name: 'Instagram',
    icon: Images.instagram,
    type: 'instagram',
  },
  {
    id: 3,
    name: 'Facebook',
    icon: Images.facebook,
    type: 'facebook',
  },
  {
    id: 4,
    name: 'WhatsApp',
    icon: Images.whatsapp,
    type: 'whatsapp',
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

const BlogDetail: React.FC<BlogDetailRouteProps> = (props: BlogDetailRouteProps) => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  //useRef variables
  const emailRef = useRef<TextInput>(null);

  //useState variables
  const [isBookMark, setIsBookMark] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [emailError, setEmailError] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [blogId, setBlogId] = useState<number>(props?.route?.params?.id);
  const [blogData, setBlogData] = useState<any>({});
  const [similarBlogs, setSimilarBlogs] = useState<any>([]);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState<number>(0);
  const [apiLoading, setApiLoading] = useState<boolean>(false);

  useEffect(() => {
    const keyboardWillShowListener = Keyboard.addListener('keyboardDidShow', (e) => {
      setKeyboardOffsetHeight(e.endCoordinates.height);
    });

    const keyboardWillHideListener = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardOffsetHeight(0);
    });

    return () => {
      keyboardWillHideListener.remove();
      keyboardWillShowListener.remove();
    };
  }, []);

  useEffect(() => {
    if (props?.route?.params?.id) {
      setBlogId(props?.route?.params?.id);
      _getBlogDetail(props?.route?.params?.id);
    }
  }, [props?.route?.params?.id]);

  useEffect(() => {
    _getBlogDetail(blogId);
  }, [blogId]);

  useEffect(() => {
    setEmailError('');
  }, [email]);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  //Function to handle the bookmark
  const _handleBookMark = () => {
    // setIsBookMark((prev) => !prev);
    _toggleBookmark();
  };

  // handling blog press
  const _handleBlogCard = async (id: number) => {
    console.log('id', id);
    navigation.navigate('blog-detail', { id: id });
  };

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle focus
  const _onBlur = () => {
    setFocusId('');
  };

  // Function - copy link
  const _copyLink = (link: any) => {
    _copyToClipboard(link);
  };

  //Function to handle the subscribe
  const _handleSubscribe = () => {
    const valid = _validation();
    if (valid == true) {
      setApiLoading(true);
      _subscribe();
    }
  };

  // Function - validation
  const _validation = () => {
    const email_regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email == null || email.length == 0 || !email) {
      setEmailError('Please enter your email');
      emailRef.current?.focus();
      return false;
    } else if (!email_regex.test(email)) {
      setEmailError('Please enter a valid email id');
      emailRef.current?.focus();
      return false;
    }
    return true;
  };

  const _handleShare = async (type: string) => {
    const url = blogData?.share_url;
    const title = blogData?.title;

    if (!url) return;

    const message = `${title}\n\n${url}`;

    try {
      switch (type) {
        case 'whatsapp': {
          const waUrl = `whatsapp://send?text=${encodeURIComponent(message)}`;
          const canOpen = await Linking.canOpenURL(waUrl);
          if (canOpen) {
            await Linking.openURL(waUrl);
          } else {
            Toast.show({ type: 'failure', text1: 'WhatsApp is not installed' });
          }
          break;
        }

        case 'twitter':
          await Linking.openURL(
            `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}`,
          );
          break;

        case 'facebook':
          await Linking.openURL(
            `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
          );
          break;

        case 'instagram':
        default:
          await Share.share({ message });
          break;
      }
    } catch (error) {
      console.log('Share Error =>', error);
    }
  };

  // API Function - get blog detail
  async function _getBlogDetail(id: number) {
    const get = false;
    const api = 'blog/detail';
    const token = null;
    const params = {
      blog_id: id,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setBlogData(response?.data?.blog_detail);
        setSimilarBlogs(response?.data?.similar_blogs);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setScreenLoader(false);
    }
  }

  // API Function - toggle bookmark
  async function _toggleBookmark() {
    const get = false;
    const api = 'blog/toggle-bookmark';
    const token = null;
    const params = {
      blog_id: blogId,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setIsBookMark((prev) => !prev);
        // Toast.show({type: 'success', text1: response?.message});
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
      }
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
    }
  }

  // API Function - subscribe
  async function _subscribe() {
    const get = false;
    const api = 'blog/subscribe';
    const token = null;
    const params = {
      email: email,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        Toast.show({ type: 'success', text1: 'Successfully subscribed!' });
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setApiLoading(false);
    }
  }

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
      <Statusbar type={1} />
      {screenLoader == true ? (
        <View style={[Styles.flexOne, Styles.center]}>
          <ScreenLoader type={2} />
        </View>
      ) : (
        <KeyboardAvoidingView
          behavior="padding"
          enabled={Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0}
        >
          <ScrollView
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            style={[Styles.backgroundColorWhite]}
            showsVerticalScrollIndicator={false}
            overScrollMode="never"
          >
            <ImageBackground
              source={{ uri: blogData?.image }}
              style={[Styles.flexOne, Styles.Height254]}
              // resizeMode="contain"
            >
              <LinearGradient
                colors={['#00000000', '#000000']}
                start={{ x: 0.9, y: 0 }}
                end={{ x: 0.8, y: 1 }}
                style={[Styles.flexOne, Styles.Height254]}
              >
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
                      {blogData?.blog_category}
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
                        {blogData?.title}
                      </Text>
                    </View>
                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                      <Image
                        source={{ uri: blogData?.author_image }}
                        style={[
                          Styles.Height14,
                          Styles.Width14,
                          Styles.marginRight2,
                          Styles.borderRadius32,
                        ]}
                      />
                      <Text
                        style={[
                          Styles.fontSize10,
                          Styles.lineHeight14,
                          Styles.poppinsRegular,
                          Styles.colorLightishPink,
                        ]}
                      >
                        {blogData?.author}
                      </Text>
                      <View
                        style={[
                          Styles.Height4,
                          Styles.Width4,
                          Styles.backgroundColorLightishPink,
                          Styles.borderRadius16,
                          Styles.marginHorizontal4,
                        ]}
                      />
                      <Text
                        style={[
                          Styles.fontSize10,
                          Styles.lineHeight14,
                          Styles.poppinsRegular,
                          Styles.colorLightishPink,
                        ]}
                      >
                        {blogData?.published_on}
                      </Text>
                    </View>
                  </View>
                </View>
              </LinearGradient>
            </ImageBackground>

            <View
              style={[
                Styles.flexGrowOne,
                Styles.backgroundColorWhite,
                Styles.borderTopLeftRadius16,
                Styles.borderTopRightRadius16,
                Styles.padding16,
                Styles.marginTopMinus16,
                Styles.paddingBottom32,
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
                style={[
                  Styles.Height1,
                  Styles.marginVertical16,
                  Styles.backgroundColorPowderPink,
                  Styles.marginBottom24,
                ]}
              />

              <>
                {TABLE_CONTENT.map((item, index) => {
                  return (
                    <View key={index} style={[Styles.marginBottom24]}>
                      <Text
                        style={[
                          Styles.fontSize18,
                          Styles.lineHeight22,
                          Styles.colorBlack,
                          Styles.poppinsMedium,
                          Styles.marginBottom14,
                        ]}
                      >
                        {item.name}
                      </Text>
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.colorTextGrey,
                          Styles.poppinsRegular,
                          Styles.textAlignLeft,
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
                  Styles.backgroundColorAntiFlashWhite2,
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
                          <TouchableOpacity
                            activeOpacity={0.7}
                            style={[Styles.alignItemsCenter]}
                            onPress={() => _handleShare(item.type)}
                          >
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
                      Styles.underLine,
                    ]}
                  >
                    {blogData?.share_url}
                  </Text>
                  <TouchableOpacity
                    activeOpacity={0.8}
                    hitSlop={{ right: 20, left: 20, bottom: 20, top: 20 }}
                    onPress={() => _copyToClipboard(blogData?.share_url)}
                  >
                    <Icon name={'link'} size={scaleWidth(18)} color={COLORS.TEXT_BLACK} />
                  </TouchableOpacity>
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
                  data={similarBlogs}
                  bounces={false}
                  overScrollMode={'never'}
                  keyboardShouldPersistTaps="always"
                  showsVerticalScrollIndicator={false}
                  style={[Styles.flexGrowOne]}
                  keyExtractor={(item, i) => `key-${i}`}
                  renderItem={({ item }) => {
                    return (
                      <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => _handleBlogCard(item?.blog_id)}
                      >
                        <BlogCard
                          border_radius={false}
                          id={item?.blog_id}
                          book_mark_icon={false}
                          category={item?.category?.name}
                          date={item?.published_on}
                          user_name={item?.author}
                          user_image={item?.author_image}
                          blog_image={item.image}
                          content={item.title}
                        />
                      </TouchableOpacity>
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
                    Join our monthly newsletter for helpful tips on how to run your business
                    smoothly
                  </Text>
                </View>

                <View style={[Styles.row, Styles.paddingTop12]}>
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
                      Styles.colorBlack,
                    ]}
                    value={email}
                    ref={emailRef}
                    placeholder={'Your email'}
                    placeholderTextColor={COLORS.LIGHT_GREY}
                    caretHidden={false}
                    maxLength={50}
                    focusId={focusId}
                    autoCorrect={false}
                    spellCheck={false}
                    keyboardType={'email-address'}
                    returnKeyType={'done'}
                    secureTextEntry={false}
                    allowFontScaling={false}
                    autoCapitalize="none"
                    autoFocus={false}
                    selectionColor={COLORS.LIGHT_GREY}
                    cursorColor={COLORS.PRIMARY_COLOR}
                    onFocus={() => _onFocusAnimation(email)}
                    onBlur={() => _onBlur()}
                    onSubmitEditing={() => emailRef.current?.focus()}
                    onChangeText={(val: string) => setEmail(val)}
                  />

                  <TouchableOpacity
                    activeOpacity={0.7}
                    disabled={apiLoading}
                    style={[
                      Styles.backgroundPrimaryColor,
                      Styles.borderTopRightRadius5,
                      Styles.paddingHorizontal16,
                      Styles.paddingVertical12,
                      Styles.borderBottomRightRadius5,
                      Styles.Width102,
                      Styles.center,
                    ]}
                    onPress={() => _handleSubscribe()}
                  >
                    {apiLoading == true ? (
                      <ScreenLoader type={1} />
                    ) : (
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
                    )}
                  </TouchableOpacity>
                </View>
                {emailError && (
                  <View style={[]}>
                    <Text
                      style={[
                        Styles.poppinsRegular,
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.colorErrorRed,
                      ]}
                    >
                      {'* '}
                      {emailError}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      )}
    </SafeAreaView>
  );
};

export default BlogDetail;
