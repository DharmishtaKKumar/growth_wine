/*
 *   File : blog-book-mark.jsx
 *   Author URI : https://evoqins.com
 *   Description : blog book mark screen
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

// manual imports
import { CONSTANTS, Styles } from '../../../Theme';
import { _formatToRupees } from '../../../Helper/converter';
import { BlogCard } from '../../Component/Cards';
import { CustomNavBar } from '../../Component/Header';
import { Service } from '../../../Service';
import { EmptyList, ScreenLoader } from '../../Component/Others';
import { Statusbar } from '../../Component/Statusbar';

type RootStackParamList = Record<string, undefined>;

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the parameter types for each screen in the stack
type BlogBookMarkParamList = RouteProp<any, any>;

// Define the type for component props
type BlogBookMarkRouteProps = {
  route: BlogBookMarkParamList;
};

const BlogBookMark: React.FC<BlogBookMarkRouteProps> = () => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  // useState variables
  const [bookmarkList, setBookMarkList] = useState<any>([]);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [pageNum, setPageNum] = useState<number>(1);
  const [footerLoader, setFooterLoader] = useState<boolean>(false);
  const [endReached, setEndReached] = useState<boolean>(false);

  useEffect(() => {
    setPageNum(1);
    setEndReached(false);
    _listBookmark(1);
  }, []);

  // handling blog press
  const _handleBlogCard = async (id: number) => {
    console.log('id', id);
    navigation.navigate('blog-detail', { id: id });
  };

  // handling the pagination
  const _handlePagination = (page_num: number) => {
    if (footerLoader == false && endReached == false) {
      setFooterLoader(true);
      _listBookmark(page_num);
      setPageNum(page_num);
    }
  };

  // API Function - list bookmark
  async function _listBookmark(page_num: number) {
    const get = false;
    const api = 'blog/bookmark-list';
    const token = null;
    const params = {
      page_num: page_num,
      page_size: 12,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      // if (response.status_code == 200) {
      //   setBookMarkList(response?.data?.blogs);
      // } else {
      //   setBookMarkList([]);
      // }
      if (response.status_code == 200) {
        const data = response?.data;
        if (data?.total_count == 0) {
          setEndReached(true);
          setBookMarkList([]);
        } else {
          if (page_num == 1) {
            setBookMarkList([...data.blogs]);
          } else if (page_num > data?.total_page) {
            setEndReached(true);
          } else {
            setBookMarkList([...bookmarkList, ...data.blogs]);
          }
        }
      } else if (response.status_code == 400) {
        setEndReached(true);
        if (page_num == 1) {
          setBookMarkList([]);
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
    <SafeAreaView
      style={[Styles.flexOne, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
      <Statusbar type={1} />
      {screenLoader == true ? (
        <View style={[Styles.flexOne, Styles.center]}>
          <ScreenLoader type={2} />
        </View>
      ) : (
        // <ScrollView
        //   keyboardShouldPersistTaps={'always'}
        //   bounces={false}
        //   style={[Styles.backgroundColorWhite, Styles.paddingHorizontal16]}
        //   showsVerticalScrollIndicator={false}
        //   overScrollMode="never"
        // >
        <View style={[Styles.backgroundColorWhite, Styles.paddingHorizontal16]}>
          {/* navigation bar */}
          <View style={[Styles.paddingTop12, Styles.paddingBottom4]}>
            <CustomNavBar navigationEnabled={true} type={1} title={'Bookmarks'} />
          </View>

          <View>
            {bookmarkList?.length > 0 ? (
              <FlatList
                data={bookmarkList}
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
                        border_radius={true}
                        id={item?.blog_id}
                        book_mark_icon={true}
                        category={item?.category?.name}
                        date={item?.published_on}
                        user_name={item?.author}
                        user_image={item?.author_image}
                        blog_image={item?.image}
                        content={item?.content}
                      />
                    </TouchableOpacity>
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
          </View>
        </View>
        // </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default BlogBookMark;
