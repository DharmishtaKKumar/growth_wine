/*
 *   File : blog-book-mark.jsx
 *   Author URI : https://evoqins.com
 *   Description : blog book mark screen
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, ScrollView, FlatList, TouchableOpacity } from 'react-native';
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

// const BLOG_LIST = [
//   {
//     id: 1,
//     category: 'Investing',
//     date: '21 Apr 2025',
//     icon: null,
//     blogImage: null,
//     user_name: 'Brad hugue',
//     content: 'What Is Risk Appetite and Why It Matters in Investing',
//   },
//   {
//     id: 2,
//     category: 'Market & Economy',
//     date: '21 Apr 2025',
//     icon: null,
//     blogImage: null,
//     user_name: 'Brad hugue',
//     content: 'How to Set Realistic Financial Goals (And Actually Achieve Them)',
//   },
//   {
//     id: 3,
//     category: 'Financial Planning',
//     date: '21 Apr 2025',
//     icon: null,
//     blogImage: null,
//     user_name: 'Brad hugue',
//     content: '5 Common Mistakes New Investors Make — And How to Avoid Them',
//   },
//   {
//     id: 4,
//     category: 'Investing',
//     date: '21 Apr 2025',
//     icon: null,
//     blogImage: null,
//     user_name: 'Brad hugue',
//     content: 'Decoding Mutual Fund Categories: Which One is Right for You?',
//   },
// ];

// define types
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

  useEffect(() => {
    _listBookmark();
  }, []);

  // handling blog press
  const _handleBlogCard = async (id: number) => {
    console.log('id', id);
    navigation.navigate('blog-detail', { id: id });
  };

  // API Function - list bookmark
  async function _listBookmark() {
    const get = false;
    const api = 'blog/bookmark-list';
    const token = null;
    const params = {
      page_num: 1,
      page_size: 12,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setBookMarkList(response?.data?.blogs);
      } else {
        setBookMarkList([]);
      }
      setScreenLoader(false);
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
        <ScrollView
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          style={[Styles.backgroundColorWhite, Styles.paddingHorizontal16]}
          showsVerticalScrollIndicator={false}
          overScrollMode="never"
        >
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
              />
            ) : (
              <View style={[Styles.FullHeight]}>
                <EmptyList title="No data found" />
              </View>
            )}
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default BlogBookMark;
