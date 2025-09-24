/*
 *   File : blog-book-mark.jsx
 *   Author URI : https://evoqins.com
 *   Description : blog book mark screen
 *   Integrations : nil
 *   Version : v1.1
 */

import React from 'react';
import { View, ScrollView, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

// manual imports
import { CONSTANTS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { _formatToRupees } from '../../../Helper/converter';
import { BlogCard } from '../../Component/Cards';
import { CustomNavBar } from '../../Component/Header';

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
type BlogBookMarkParamList = RouteProp<any, any>;

// Define the type for component props
type BlogBookMarkRouteProps = {
  route: BlogBookMarkParamList;
};

const BlogBookMark: React.FC<BlogBookMarkRouteProps> = () => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  // handling blog press
  const _handleBlogCard = async (id: number) => {
    console.log('id', id);
    navigation.navigate('blog-detail');
  };

  return (
    <SafeAreaView
      style={[Styles.flexOne, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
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
                    border_radius={true}
                    id={item.id}
                    book_mark_icon={true}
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
    </SafeAreaView>
  );
};

export default BlogBookMark;
