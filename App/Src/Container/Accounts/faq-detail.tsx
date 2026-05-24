/* File : faq-detail.tsx
 * Description :faq detail screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, Styles } from '../../../Theme';
import { Statusbar } from '../../Component/Statusbar';
import { CustomNavBar } from '../../Component/Header';
import { SearchInput } from '../../Component/FormElements';
import Accordion from 'react-native-collapsible/Accordion';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { RouteProp } from '@react-navigation/native';
import { Service } from '../../../Service';
import { ScreenLoader } from '../../Component/Others';
import RenderHTML from 'react-native-render-html';

// const POPULAR_FAQ = [
//   {
//     id: 1,
//     question: 'What is Growthvine?',
//     answer:
//       'Growthvine is a smart investing app that helps you grow your wealth by investing in mutual funds. You can set financial goals, explore curated investment baskets, and track your progress—all in one place.',
//   },
//   {
//     id: 2,
//     question: 'Who can use the Growthvine app?',
//     answer:
//       'Growthvine is a smart investing app that helps you grow your wealth by investing in mutual funds. You can set financial goals, explore curated investment baskets, and track your progress—all in one place.',
//   },
//   {
//     id: 3,
//     question: 'Is my money safe with Growthvine?',
//     answer:
//       'Growthvine is a smart investing app that helps you grow your wealth by investing in mutual funds. You can set financial goals, explore curated investment baskets, and track your progress—all in one place.',
//   },
//   {
//     id: 4,
//     question: 'Is there a minimum investment amount?',
//     answer:
//       'Growthvine is a smart investing app that helps you grow your wealth by investing in mutual funds. You can set financial goals, explore curated investment baskets, and track your progress—all in one place.',
//   },
//   {
//     id: 5,
//     question: 'Are there any fees or commissions?',
//     answer:
//       'Growthvine is a smart investing app that helps you grow your wealth by investing in mutual funds. You can set financial goals, explore curated investment baskets, and track your progress—all in one place.',
//   },
//   {
//     id: 6,
//     question: 'How are the baskets created?',
//     answer:
//       'Growthvine is a smart investing app that helps you grow your wealth by investing in mutual funds. You can set financial goals, explore curated investment baskets, and track your progress—all in one place.',
//   },
// ];

// Define the parameter types for each screen in the stack
type FaqParamList = RouteProp<any, any>;

// Define the type for component props
type FaqRouteProps = {
  route: FaqParamList;
};

const FaqDetail: React.FC<FaqRouteProps> = (props: FaqRouteProps) => {
  // useRef variable
  const scrollRef = useRef<ScrollView>(null);

  // useState variables
  const [activeSections, setActiveSections] = useState<any>([]);
  const [faqList, setFaqList] = useState<any>([]);
  const [categoryId, setCategoryId] = useState<number>(props?.route?.params?.faq_category_id);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string | null>('');

  useEffect(() => {
    if (props?.route?.params?.faq_category_id) {
      setCategoryId(props?.route?.params?.faq_category_id);
    }
  }, [props?.route?.params?.faq_category_id]);

  useEffect(() => {
    _getFaqs(searchQuery);
  }, [categoryId]);

  // Function - handle search
  const _handleSearch = async (text: string) => {
    setSearchQuery(text);
    if (text.trim().length > 0) {
      await _getFaqs(text.trim());
    } else {
      setFaqList([]); // clear faqList
    }
  };
  // Function - handle section accordion
  const _handleAccordion = (index: number, is_active: boolean) => {
    if (is_active == false) {
      setActiveSections([index]);
      const height = Dimensions.get('window').height;
      const scroll_height = height * 2;
      // programmatically scrolling the scroll view to avoid flickering
      scrollRef.current.scrollTo({ y: scroll_height, animated: true });
    } else {
      setActiveSections([]);
    }
  };

  // HTML tag styles
  const tagsStyles = {
    p: {
      color: COLORS.BLACK,
      fontFamily: 'Poppins-Regular',
      fontSize: scaleWidth(12),
      lineHeight: scaleWidth(18),
      marginBottom: scaleWidth(6),
    },
    strong: { fontFamily: 'Poppins-Medium', fontWeight: '600' },
    b: { fontFamily: 'Poppins-Medium', fontWeight: '600' },
    ul: { paddingLeft: scaleWidth(14), marginBottom: scaleWidth(6) },
    li: {
      fontFamily: 'Poppins-Regular',
      fontSize: scaleWidth(12),
      color: COLORS.BLACK,
      lineHeight: scaleWidth(18),
      marginBottom: scaleWidth(4),
    },
    br: { height: 4 },
  };

  const system_fonts = ['Poppins-Regular', 'Poppins-Medium', 'Poppins-SemiBold'];

  // Function - render section header
  const _renderHeader = (content: any, index: number, is_active: boolean) => {
    const isFirstItem = index == 0;
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          Styles.paddingHorizontal16,
          is_active && Styles.backgroundColorAntiFlashWhite2,
          is_active && isFirstItem && Styles.marginTop16,
        ]}
        onPress={() => _handleAccordion(index, is_active)}
      >
        <View
          style={[
            Styles.flexOne,
            Styles.paddingVertical16,
            !is_active && Styles.borderBottomWidth1,
            !is_active && Styles.borderColorAmericanSilver,
          ]}
        >
          <View style={[Styles.rowSpaceCenter]}>
            <View style={[Styles.rowCenter]}>
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorBlack,
                ]}
              >
                {content.question}
              </Text>
            </View>
            <Icon
              name="down-arrow"
              size={scaleWidth(16)}
              color={COLORS.PRIMARY}
              style={is_active ? Styles.transForm180 : null}
            />
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  // Function - render section content
  const _renderContent = (content: any, index: number, is_active: boolean) => {
    const htmlContent = content?.answer_html || content?.answer || '';
    return (
      <View
        style={[
          Styles.paddingBottom16,
          Styles.paddingHorizontal16,
          is_active && Styles.backgroundColorAntiFlashWhite2,
        ]}
      >
        {/* <Text
          style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorBlack]}
        >
          {content.answer}
        </Text> */}
        <RenderHTML
          contentWidth={Dimensions.get('window').width - 40}
          source={{ html: htmlContent }}
          tagsStyles={tagsStyles}
          systemFonts={system_fonts}
          enableCSSInlineProcessing={false}
          defaultTextProps={{
            allowFontScaling: false,
            selectable: true,
          }}
          renderersProps={{
            p: { ignoredStyles: ['margin', 'padding'] },
            ul: { ignoredStyles: ['margin'] },
            ol: { ignoredStyles: ['margin'] },
          }}
        />
      </View>
    );
  };

  // API Function - get faqs
  async function _getFaqs(query: string | null) {
    setScreenLoader(true);
    const get = false;
    const api = 'faq/list';
    const token = null;
    const params = {
      faq_category_id: categoryId,
      query: query,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setFaqList(response?.data);
      } else {
        setFaqList([]);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setScreenLoader(false);
    }
  }

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <Statusbar type={1} />

      <ScrollView
        ref={scrollRef}
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        overScrollMode="never"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[Styles.paddingVertical16, Styles.paddingBottom50]}
      >
        <View style={[Styles.paddingHorizontal16]}>
          <CustomNavBar navigationEnabled={true} type={1} title="Frequently asked questions" />
        </View>

        <View style={[Styles.marginTop16, Styles.marginBottom8, Styles.paddingHorizontal16]}>
          <SearchInput type={2} editable={true} onPressItem={_handleSearch} autoFocus={false} />
        </View>
        {screenLoader == true ? (
          <View style={[Styles.Height545, Styles.center]}>
            <ScreenLoader type={2} />
          </View>
        ) : (
          <Accordion
            activeSections={activeSections}
            sections={faqList}
            touchableProps={{ activeOpacity: 0.8 }}
            underlayColor={null}
            renderHeader={_renderHeader}
            renderContent={_renderContent}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default FaqDetail;
