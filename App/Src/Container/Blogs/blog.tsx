/* File : blog.tsx
 * Description : blog screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  FlatList,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Styles } from '../../../Theme';
import { Statusbar } from '../../Component/StatusBar';

//manual imports
import Images from '../../../Assets/Images';
import { BlogCard } from '../../Component/Cards';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import COLOUR from '../../../Theme/colors';
import LinearGradient from 'react-native-linear-gradient';

const BLOG_DATA = [
  {
    id: 1,
    name: 'Brad hugue',
    date: '21 Apr 2025',
    content: 'How to Set Realistic Financial Goals (And Actually Achieve Them)',
    icon: Images.blog1,
    recommended: true,
  },
  {
    id: 2,
    name: 'Brad hugue',
    date: '21 Apr 2025',
    content: 'How to Set Realistic Financial Goals (And Actually Achieve Them)',
    icon: Images.blog1,
    recommended: true,
  },
  {
    id: 3,
    name: 'Brad hugue',
    date: '21 Apr 2025',
    content: 'How to Set Realistic Financial Goals (And Actually Achieve Them)',
    icon: Images.blog1,
    recommended: false,
  },
  {
    id: 4,
    name: 'Brad hugue',
    date: '21 Apr 2025',
    content: 'How to Set Realistic Financial Goals (And Actually Achieve Them)',
    icon: Images.blog1,
    recommended: false,
  },
  {
    id: 5,
    name: 'Brad hugue',
    date: '21 Apr 2025',
    content: 'How to Set Realistic Financial Goals (And Actually Achieve Them)',
    icon: Images.blog1,
    recommended: false,
  },
];

const FILTER_LIST = [
  { id: 1, name: 'All' },
  {
    id: 2,
    name: 'Investing',
  },
  {
    id: 3,
    name: 'Market & Economy',
  },
  {
    id: 4,
    name: 'Financial Planning',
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

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  goalDetail: { id: number };
};

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const Blogs: React.FC = () => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  //useState variables
  // const [isBookMark, setIsBookMark] = useState<boolean>(false);
  const [filterId, setFilterId] = useState<number>(1);
  const [blogListData, setBlogListData] = useState<any>();

  useEffect(() => {
    const filter_name = FILTER_LIST.filter((item) => item.id == filterId);
    const filter_data = BLOG_LIST.filter((item) => item.category === filter_name[0].name);
    console.log('filter_data:', filter_data);
    if (filter_name[0].name != 'All') {
      setBlogListData(filter_data);
    } else {
      setBlogListData(BLOG_LIST);
    }
  }, [filterId]);

  //Function to handle the bookmark
  // const _handleBookMark = () => {
  //   setIsBookMark((prev) => !prev);
  //   navigation.navigate('blog-book-mark');
  // };

  //Function to select the filter
  const _handleFilterOption = (id: number) => {
    console.log('id ::', id);
    setFilterId(id);
  };

  // handling blog press
  const _handleBlogCard = async (id: number) => {
    console.log('id', id);
    navigation.navigate('blog-detail');
    // const goal_data = GOAL_CARD.filter((item) => item.id == id);
    // navigation.navigate('goal-detail', { data: goal_data });
  };

  const _handleBookMark = () => {
    navigation.navigate('blog-book-mark');
  };

  //Inline component for blog card
  const BlogCards: React.FC<{
    id: number;
    name: string;
    content: string;
    date: string;
    image: string;
    recommended: boolean;
  }> = ({ name, date, content, image, recommended }) => {
    return (
      <View>
        <ImageBackground
          source={image}
          style={[
            Styles.Height254,
            Styles.Width254,
            Styles.flexOne,
            Styles.borderRadius16,
            Styles.marginTopMinus15,
            { overflow: 'hidden' },
          ]}
        >
          <LinearGradient
            colors={['#00000000', '#000000']}
            start={{ x: 0.85, y: 0.3 }}
            end={{ x: 1, y: 1 }}
            style={[Styles.Height254, Styles.Width254, Styles.borderRadius16]}
          >
            <View
              style={[
                Styles.positionAbsoluteBottom,
                Styles.paddingHorizontal12,
                Styles.paddingBottom12,
              ]}
            >
              <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom8]}>
                <Image
                  source={Images.blog_icon_image}
                  style={[Styles.Height18, Styles.Width18, Styles.marginRight4]}
                />
                <Text
                  style={[
                    Styles.fontSize10,
                    Styles.lineHeight14,
                    Styles.poppinsRegular,
                    Styles.colorWhite,
                  ]}
                >
                  {name}
                </Text>
                <View
                  style={[
                    Styles.Height6,
                    Styles.Width6,
                    Styles.backgroundColorWhite,
                    Styles.borderRadius16,
                    Styles.marginHorizontal4,
                  ]}
                />
                <Text
                  style={[
                    Styles.fontSize10,
                    Styles.lineHeight14,
                    Styles.poppinsRegular,
                    Styles.colorWhite,
                  ]}
                >
                  {date}
                </Text>
              </View>

              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight18,
                  Styles.colorWhite,
                  Styles.poppinsSemiBold,
                ]}
              >
                {content}
              </Text>
            </View>
          </LinearGradient>
        </ImageBackground>
        {recommended == true && (
          <View>
            <View
              style={[
                { alignSelf: 'flex-end' },
                Styles.marginRight70,
                Styles.Width20,
                Styles.marginTopMinus260,
                Styles.borderTopLeftRadius14,
                Styles.Height6,
                Styles.backgroundColorYellowRed,
              ]}
            />

            <View
              style={[
                Styles.row,
                Styles.alignItemsCenter,
                Styles.Width75,
                Styles.Height20,
                Styles.alignSelfFlexEnd,
                Styles.backgroundJasmineShade,
                Styles.borderBottomLeftRadius8,
                Styles.borderTopLeftRadius4,
                Styles.marginTopMinus8,
              ]}
            >
              <Image
                source={Images.fire}
                style={[Styles.Height12, Styles.Width12, Styles.marginLeft8, Styles.marginRight2]}
              />
              <Text
                style={[
                  Styles.fontSize10,
                  Styles.lineHeight20,
                  Styles.poppinsMedium,
                  Styles.colorAlloyOrange,
                  Styles.marginRight8,
                ]}
              >
                Trending
              </Text>
              {/* // </View> */}
              {/* )} */}
            </View>
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: '#0F0F0F' }]} edges={['top']}>
      <View
        style={[
          Styles.flexGrowOne,
          Styles.backgroundColorWhite,
          Styles.paddingTop24,
          Styles.paddingHorizontal16,
        ]}
      >
        {/* status bar */}
        <Statusbar type={1} />
        <ScrollView
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
        >
          <>
            <View style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom16]}>
              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight20,
                  Styles.poppinsSemiBold,
                  Styles.colorBlack,
                ]}
              >
                Growthvine Stories
              </Text>
              <TouchableOpacity activeOpacity={0.7} onPress={() => _handleBookMark()}>
                <Icon name={'bookmark'} size={scaleWidth(16)} color={COLOUR.BLACK} />
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              overScrollMode="never"
            >
              {BLOG_DATA.map((item, index) => {
                return (
                  <View
                    style={[Styles.marginRight16, Styles.marginTop24]}
                    key={`carousel-item-${index}`}
                  >
                    <BlogCards
                      id={item.id}
                      name={item.name}
                      date={item.date}
                      content={item.content}
                      image={item.icon}
                      recommended={item.recommended}
                    />
                  </View>
                );
              })}
            </ScrollView>
          </>

          <View style={[Styles.paddingTop20]}>
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.colorBlack,
                Styles.poppinsSemiBold,
              ]}
            >
              For you
            </Text>
          </View>

          <View style={[Styles.paddingTop16]}>
            <FlatList
              data={FILTER_LIST}
              bounces={false}
              horizontal={true}
              overScrollMode={'never'}
              keyboardShouldPersistTaps="always"
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              style={[Styles.flexGrowOne]}
              keyExtractor={(item, i) => `key-${i}`}
              renderItem={({ item }) => {
                return (
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => _handleFilterOption(item.id)}
                    style={[
                      Styles.paddingHorizontal12,
                      Styles.paddingVertical6,
                      item.id == filterId
                        ? Styles.backgroundColorLavender
                        : Styles.backgroundColorPinkishGrey,
                      Styles.borderRadius82,
                      Styles.marginRight8,
                    ]}
                  >
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight14,
                        Styles.poppinsMedium,
                        item.id == filterId ? Styles.colorWhite : Styles.colorBlack,
                      ]}
                    >
                      {item.name}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
          </View>

          <View style={[Styles.paddingTop16]}>
            <FlatList
              data={blogListData}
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
                      border_radius={true}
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
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default Blogs;
