/* File : faq.tsx
 * Description :faq screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, Styles } from '../../../Theme';
import { Statusbar } from '../../Component/Statusbar';
import { CustomNavBar } from '../../Component/Header';
import { SearchInput } from '../../Component/FormElements';
import Accordion from 'react-native-collapsible/Accordion';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { Service } from '../../../Service';
import { ScreenLoader } from '../../Component/Others';
import RenderHTML from 'react-native-render-html';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'faq-detail': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const Faq: React.FC = () => {
  const navigation = useNavigation<NavigationType>();
  const scrollRef = useRef<ScrollView>(null);

  const [activeSections, setActiveSections] = useState<any>([]);
  const [faqList, setFaqList] = useState<any>([]);
  const [faqCategories, setFaqCategories] = useState<any>([]);
  const [popularFaqs, setPopularFaqs] = useState<any>([]);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    _listFaqs();
  }, []);

  const _handleSearch = async (text: string) => {
    setSearchQuery(text);
    if (text.trim().length > 0) {
      await _getFaqs(text.trim());
    } else {
      setFaqList([]);
    }
  };

  const _handleFaqDetail = (faq_category_id: number) => {
    navigation.navigate('faq-detail', { faq_category_id: faq_category_id });
  };

  const _handleAccordion = (index: number, is_active: boolean) => {
    if (!is_active) {
      setActiveSections([index]);
      const height = Dimensions.get('window').height;
      const scroll_height = height * 2;
      scrollRef.current?.scrollTo({ y: scroll_height, animated: true });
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

  // render header of each accordion
  const _renderHeader = (content: any, index: number, is_active: boolean) => {
    const isFirstItem = index == 0;
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          Styles.paddingHorizontal16,
          is_active && isFirstItem && Styles.marginTop16,
          is_active && Styles.backgroundColorAntiFlashWhite2,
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

  // ✅ render content (HTML inside)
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

  // API - fetch FAQ list
  async function _listFaqs() {
    const get = true;
    const api = 'faq/get';
    const token = null;
    const params = null;
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response));
      if (response.status_code == 200) {
        setFaqCategories(response?.data?.category);
        setPopularFaqs(response?.data?.popular_faq);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setScreenLoader(false);
    }
  }

  async function _getFaqs(query: string) {
    setScreenLoader(true);
    const get = false;
    const api = 'faq/list';
    const token = null;
    const params = {
      faq_category_id: null,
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

        <View style={[Styles.marginTop16, Styles.marginBottom24, Styles.paddingHorizontal16]}>
          <SearchInput type={2} editable={true} onPressItem={_handleSearch} autoFocus={false} />
        </View>

        {screenLoader ? (
          <View style={[Styles.Height545, Styles.center]}>
            <ScreenLoader type={2} />
          </View>
        ) : (
          <>
            {searchQuery.length == 0 && (
              <>
                <FlatList
                  data={faqCategories}
                  bounces={false}
                  numColumns={2}
                  columnWrapperStyle={[Styles.spaceBetween]}
                  overScrollMode={'never'}
                  keyboardShouldPersistTaps="always"
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={[Styles.flexGrowOne, Styles.paddingHorizontal16]}
                  style={[Styles.flexOne]}
                  keyExtractor={(item, i) => `key-${i}`}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() => _handleFaqDetail(item?.category_id)}
                    >
                      <View
                        style={[
                          Styles.padding16,
                          Styles.backgroundColorLiteBlue,
                          Styles.Width156,
                          Styles.borderRadius8,
                          Styles.marginBottom16,
                        ]}
                      >
                        <Image
                          source={{ uri: item.icon }}
                          style={[Styles.marginBottom8, Styles.Height24, Styles.Width24]}
                        />
                        <Text
                          style={[
                            Styles.poppinsMedium,
                            Styles.fontSize12,
                            Styles.lineHeight20,
                            Styles.colorBlack,
                          ]}
                        >
                          {item.category_name}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  )}
                />
                <Text
                  style={[
                    Styles.poppinsMedium,
                    Styles.fontSize14,
                    Styles.lineHeight18,
                    Styles.colorBlack,
                    Styles.marginTop26,
                    Styles.paddingHorizontal16,
                  ]}
                >
                  Popular FAQs
                </Text>
              </>
            )}

            <Accordion
              activeSections={activeSections}
              sections={searchQuery.length > 0 ? faqList : popularFaqs}
              touchableProps={{ activeOpacity: 0.8 }}
              underlayColor={null}
              renderHeader={_renderHeader}
              renderContent={_renderContent}
            />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Faq;
