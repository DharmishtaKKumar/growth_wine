/* File : faq.tsx
 * Description :faq screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useRef, useState } from 'react';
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
import { Statusbar } from '../../Component/StatusBar';
import Images from '../../../Assets/Images';
import { CustomNavBar } from '../../Component/Header';
import { SearchInput } from '../../Component/FormElements';
import Accordion from 'react-native-collapsible/Accordion';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

const POPULAR_FAQ = [
  {
    id: 1,
    question: 'What is Growthvine?',
    answer:
      'Growthvine is a smart investing app that helps you grow your wealth by investing in mutual funds. You can set financial goals, explore curated investment baskets, and track your progress—all in one place.',
  },
  {
    id: 2,
    question: 'Who can use the Growthvine app?',
    answer:
      'Growthvine is a smart investing app that helps you grow your wealth by investing in mutual funds. You can set financial goals, explore curated investment baskets, and track your progress—all in one place.',
  },
  {
    id: 3,
    question: 'Is my money safe with Growthvine?',
    answer:
      'Growthvine is a smart investing app that helps you grow your wealth by investing in mutual funds. You can set financial goals, explore curated investment baskets, and track your progress—all in one place.',
  },
  {
    id: 4,
    question: 'Is there a minimum investment amount?',
    answer:
      'Growthvine is a smart investing app that helps you grow your wealth by investing in mutual funds. You can set financial goals, explore curated investment baskets, and track your progress—all in one place.',
  },
  {
    id: 5,
    question: 'Are there any fees or commissions?',
    answer:
      'Growthvine is a smart investing app that helps you grow your wealth by investing in mutual funds. You can set financial goals, explore curated investment baskets, and track your progress—all in one place.',
  },
  {
    id: 6,
    question: 'How are the baskets created?',
    answer:
      'Growthvine is a smart investing app that helps you grow your wealth by investing in mutual funds. You can set financial goals, explore curated investment baskets, and track your progress—all in one place.',
  },
];

const FAQ_CATEGORIES = [
  {
    id: 1,
    image: Images.faq_1,
    name: 'Getting Started',
  },
  {
    id: 2,
    image: Images.faq_2,
    name: 'Investing & Baskets',
  },
  {
    id: 3,
    image: Images.faq_3,
    name: 'Goals & Planning',
  },
  {
    id: 4,
    image: Images.faq_4,
    name: 'Mutual Funds',
  },
  {
    id: 5,
    image: Images.faq_5,
    name: 'Security & Privacy',
  },
  {
    id: 6,
    image: Images.faq_6,
    name: 'Offers & Vouchers',
  },
];

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'faq-detail': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const Faq: React.FC = () => {
  // useNavigation variables
  const navigation = useNavigation<NavigationType>();

  // useRef variable
  const scrollRef = useRef<ScrollView>(null);

  // useState variables
  const [activeSections, setActiveSections] = useState<any>([]);

  // Function - handle search
  const _handleSearch = () => {};

  // Function - handle faq detail
  const _handleFaqDetail = () => {
    navigation.navigate('faq-detail');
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

  // Function - render section header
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
    return (
      <View
        style={[
          Styles.paddingBottom16,
          Styles.paddingHorizontal16,
          is_active && Styles.backgroundColorAntiFlashWhite2,
        ]}
      >
        <Text
          style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorBlack]}
        >
          {content.answer}
        </Text>
      </View>
    );
  };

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
        <FlatList
          data={FAQ_CATEGORIES}
          bounces={false}
          numColumns={2}
          columnWrapperStyle={[Styles.spaceBetween]}
          overScrollMode={'never'}
          keyboardShouldPersistTaps="always"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[Styles.flexGrowOne, Styles.paddingHorizontal16]}
          style={[Styles.flexOne]}
          keyExtractor={(item, i) => `key-${i}`}
          renderItem={({ item }) => {
            return (
              <TouchableOpacity activeOpacity={0.7} onPress={_handleFaqDetail}>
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
                    source={item.image}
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
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          }}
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

        <Accordion
          activeSections={activeSections}
          sections={POPULAR_FAQ}
          touchableProps={{ activeOpacity: 0.8 }}
          underlayColor={null}
          renderHeader={_renderHeader}
          renderContent={_renderContent}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Faq;
