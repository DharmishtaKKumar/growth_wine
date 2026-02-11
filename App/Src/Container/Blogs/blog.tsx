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
import { Statusbar } from '../../Component/Statusbar';
import LinearGradient from 'react-native-linear-gradient';
import { StackNavigationProp } from '@react-navigation/stack';
import { useIsFocused, useNavigation } from '@react-navigation/native';

//manual imports
import Images from '../../../Assets/Images';
import { BlogCard } from '../../Component/Cards';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import COLOUR from '../../../Theme/colors';
import { Service } from '../../../Service';
import { EmptyList, ScreenLoader } from '../../Component/Others';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  goalDetail: { id: number };
};

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const Blogs: React.FC = () => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  const isFocused = useIsFocused();

  //useState variables
  // const [isBookMark, setIsBookMark] = useState<boolean>(false);
  const [filterData, setFilterData] = useState<any>([]);
  const [filterId, setFilterId] = useState<number>(1);
  const [blogListData, setBlogListData] = useState<any>([]);
  const [blogList, setBlogList] = useState<any>([]);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [listLoading, setListLoading] = useState<boolean>(false);

  useEffect(() => {
    if (isFocused) {
      _getBlogList();
      _getFilteredList(filterId);
    }
  }, [isFocused, filterId]);

  // useEffect(() => {
  //   const filter_name = filterData.find((item: any) => item?.value == filterId);

  //   if (!filter_name || filter_name.label === 'All') {
  //     // Show all blogs
  //     setBlogListData(blogList);
  //   } else {
  //     const filter_data = blogList.filter((item: any) => item?.blog_category === filter_name.label);
  //     setBlogListData(filter_data);
  //   }
  // }, [filterId, blogList, filterData]);

  //Function to handle the bookmark
  // const _handleBookMark = () => {
  //   setIsBookMark((prev) => !prev);
  //   navigation.navigate('blog-book-mark');
  // };

  //Function to select the filter
  const _handleFilterOption = (id: number) => {
    console.log('id ::', id);
    setFilterId(id);
    _getFilteredList(id);
  };

  // handling blog press
  const _handleBlogCard = (id: number) => {
    console.log('id', id);
    navigation.navigate('blog-detail', { id: id });
  };

  const _handleBookMark = () => {
    navigation.navigate('blog-book-mark');
  };

  // API Function - get blog list
  async function _getBlogList() {
    const get = true;
    const api = 'blog/get-blog';
    const token = null;
    const params = null;
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response));
      if (response.status_code == 200) {
        setBlogList(response?.data?.trending_list);
        setFilterData(response?.data?.blog_category);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setScreenLoader(false);
    }
  }

  // API Function - get filtered list
  async function _getFilteredList(id: number) {
    setListLoading(true);
    const get = false;
    const api = 'blog/list';
    const token = null;
    const params = {
      blog_category: id ? id : filterId,
      page_num: 1,
      page_size: 12,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response));
      if (response.status_code == 200) {
        setBlogListData(response?.data?.blog[0]);
      }
      setScreenLoader(false);
      setListLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setScreenLoader(false);
      setListLoading(false);
    }
  }

  //Inline component for blog card
  const BlogCards: React.FC<{
    id: number;
    name: string;
    content: string;
    date: string;
    image: string;
    recommended: boolean;
    authorImage: string;
  }> = ({ name, date, content, image, recommended, authorImage }) => {
    return (
      <View>
        <ImageBackground
          source={{ uri: image }}
          style={[
            Styles.Height254,
            Styles.Width254,
            Styles.flexOne,
            Styles.borderRadius16,
            Styles.marginTopMinus15,
            Styles.overFlow,
          ]}
          resizeMode="contain"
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
                  source={{ uri: authorImage }}
                  style={[
                    Styles.Height18,
                    Styles.Width18,
                    Styles.marginRight4,
                    Styles.borderRadius32,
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
                Styles.alignSelfFlexEnd,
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
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      {/* status bar */}
      <Statusbar type={1} />
      <View
        style={[
          Styles.flexGrowOne,
          Styles.backgroundColorWhite,
          // Styles.paddingTop24,
          Styles.paddingHorizontal16,
        ]}
      >
        {screenLoader == true ? (
          <View style={[Styles.flexOne, Styles.center]}>
            <ScreenLoader type={2} />
          </View>
        ) : (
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
                    Styles.paddingTop24,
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
                {blogList.map((item, index) => {
                  return (
                    <View
                      style={[Styles.marginRight16, Styles.marginTop24]}
                      key={`carousel-item-${index}`}
                    >
                      <BlogCards
                        id={item.blog_id}
                        name={item.author}
                        date={item.published_on}
                        content={item.title}
                        image={item.image}
                        authorImage={item?.author_image}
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
                data={filterData}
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
                      onPress={() => _handleFilterOption(item.value)}
                      style={[
                        Styles.paddingHorizontal12,
                        Styles.paddingVertical6,
                        item?.value == filterId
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
                          item?.value == filterId ? Styles.colorWhite : Styles.colorBlack,
                        ]}
                      >
                        {item.label}
                      </Text>
                    </TouchableOpacity>
                  );
                }}
              />
            </View>

            <View style={[Styles.paddingTop16]}>
              {listLoading == true ? (
                <View style={[Styles.center]}>
                  <ScreenLoader type={2} />
                </View>
              ) : (
                <>
                  {blogListData?.length > 0 ? (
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
                          <TouchableOpacity
                            activeOpacity={0.7}
                            onPress={() => _handleBlogCard(item?.blog_id)}
                          >
                            <BlogCard
                              border_radius={true}
                              id={item.blog_id}
                              book_mark_icon={false}
                              category={item.blog_category}
                              date={item.published_on}
                              user_name={item.author}
                              user_image={item.author_image}
                              blog_image={item.image}
                              content={item.title}
                            />
                          </TouchableOpacity>
                        );
                      }}
                    />
                  ) : (
                    <View>
                      <EmptyList title="No data found" />
                    </View>
                  )}
                </>
              )}
            </View>
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
};

export default Blogs;
