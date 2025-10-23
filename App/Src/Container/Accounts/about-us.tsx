/* File : add-us.tsx
 * Description :about us screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Styles } from '../../../Theme';
import { Statusbar } from '../../Component/Statusbar';
import { CustomNavBar } from '../../Component/Header';
import Images from '../../../Assets/Images';

const TEAM = [
  {
    id: 1,
    name: 'You',
    role: 'CEO',
    image: Images.mem_1,
    color: '#F9EFCB',
  },
  {
    id: 2,
    name: 'Dianne',
    role: 'CEO',
    image: Images.mem_2,
    color: '#D5EEF6',
  },
  {
    id: 3,
    name: 'John Co',
    role: 'CEO',
    image: Images.mem_3,
    color: '#F8E3FB',
  },
  {
    id: 4,
    name: 'Jerome',
    role: 'CEO',
    image: Images.mem_4,
    color: '#E3EDFB',
  },
];

const AboutUs: React.FC = () => {
  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <Statusbar type={1} />
      <ScrollView
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        overScrollMode="never"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[Styles.paddingTop16]}
      >
        <View style={[Styles.paddingHorizontal16]}>
          <CustomNavBar navigationEnabled={true} type={1} title="About us" />
          <View style={[Styles.marginVertical8]}>
            <Text
              style={[
                Styles.marginBottom8,
                Styles.poppinsSemiBold,
                Styles.fontSize16,
                Styles.lineHeight22,
                Styles.colorBlack,
              ]}
            >
              About Growthvine
            </Text>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.lineHeight18,
                Styles.colorTextBlack,
                Styles.textAlignLeft,
              ]}
            >
              {
                'At Growthvine, we believe that growth should be intentional, empowering, and accessible to everyone. Whether you’re building your wealth, your skills, or your business, Growthvine is your digital partner in\nprogress.\nWe’re not just an app — we’re a movement towards smarter decisions, guided strategies, and a community of individuals committed to long-term growth.'
              }
            </Text>
          </View>
          <View
            style={[
              Styles.marginVertical24,
              Styles.padding16,
              Styles.backgroundColorAliceBlue,
              Styles.center,
            ]}
          >
            <Text
              style={[
                Styles.poppinsSemiBold,
                Styles.fontSize16,
                Styles.lineHeight24,
                Styles.colorPrimary,
                Styles.marginBottom8,
              ]}
            >
              Our mission
            </Text>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.lineHeight18,
                Styles.colorTextBlack,
                Styles.textAlignCenter,
              ]}
            >
              To simplify growth for individualsand teams by providing tools, insights, and
              personalized pathways that lead to real, measurable progress financially,
              professionally, and personally.
            </Text>
          </View>
          <View
            style={[
              Styles.marginVertical24,
              Styles.padding16,
              Styles.backgroundColorAliceBlue,
              Styles.center,
            ]}
          >
            <Text
              style={[
                Styles.poppinsSemiBold,
                Styles.fontSize16,
                Styles.lineHeight24,
                Styles.colorPrimary,
                Styles.marginBottom8,
              ]}
            >
              Our vision
            </Text>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.lineHeight18,
                Styles.colorTextBlack,
                Styles.textAlignCenter,
                Styles.paddingHorizontal2,
              ]}
            >
              To become the most trusted platform for sustainable growth — where users don’t just
              track progress, but unlock potential, take bold steps, and achieve more than they
              imagined.
            </Text>
          </View>
          <View style={[Styles.marginBottom32]}>
            <Text
              style={[
                Styles.poppinsSemiBold,
                Styles.fontSize16,
                Styles.lineHeight24,
                Styles.colorBlack,
                Styles.marginBottom8,
              ]}
            >
              Why Growthvine?
            </Text>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.lineHeight18,
                Styles.colorTextBlack,
              ]}
            >
              Because growth should never feel overwhelming. With Growthvine, every step you take is
              clear, intentional, and backed by design and data that work in your favor.
            </Text>
          </View>
          <Text
            style={[
              Styles.poppinsSemiBold,
              Styles.fontSize16,
              Styles.lineHeight24,
              Styles.colorBlack,
              Styles.marginBottom12,
            ]}
          >
            Our team
          </Text>
        </View>

        <ScrollView horizontal={true} overScrollMode="never" style={[Styles.marginBottom74]}>
          {TEAM.map((item, index) => {
            const isFirst = index == 0;
            return (
              <View
                key={item.id || item.name || index}
                style={[
                  Styles.alignItemsCenter,
                  Styles.marginRight16,
                  isFirst && Styles.marginLeft16,
                ]}
              >
                <View
                  style={[
                    Styles.HeightWidth68,
                    Styles.borderRadius50,
                    Styles.center,
                    Styles.padding4,
                    { backgroundColor: item.color },
                  ]}
                >
                  <View
                    style={[
                      Styles.HeightWidth60,
                      Styles.borderRadius50,
                      Styles.borderWidth4,
                      Styles.borderColorWhite,
                      Styles.center,
                      { backgroundColor: item.color },
                    ]}
                  >
                    <Image source={item.image} style={[Styles.HeightWidth40]} />
                  </View>
                </View>
                <Text
                  style={[
                    Styles.marginTop2,
                    Styles.poppinsMedium,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorBlack,
                  ]}
                >
                  {item.name}
                </Text>
                <Text
                  style={[
                    Styles.poppinsMedium,
                    Styles.fontSize10,
                    Styles.lineHeight16,
                    Styles.colorGraniteGray,
                  ]}
                >
                  {item.role}
                </Text>
              </View>
            );
          })}
        </ScrollView>
        <View
          style={[
            Styles.marginTop16,
            Styles.backgroundColorPinkishGrey,
            Styles.paddingHorizontal16,
            Styles.paddingTop16,
            Styles.paddingBottom50,
          ]}
        >
          <Image
            source={Images.logo_text_2}
            style={[
              Styles.Height45,
              Styles.Width181,
              Styles.resizeModeContain,
              Styles.marginBottom16,
            ]}
          />
          <TouchableOpacity activeOpacity={0.8}>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.colorBlack,
              ]}
            >
              Have questions or feedback? Reach us at{' '}
              <Text style={[Styles.colorLavender]}>feedbacks@growthvine.com</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AboutUs;
