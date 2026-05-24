import React, { useEffect, useState } from 'react';
import { View, Text, ImageBackground, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Images from '../../../Assets/Images';
import { COLORS, Styles } from '../../../Theme';
import { Image } from 'react-native';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { AnimationBubble, HomeDashboardCard } from '../Cards';

// props
type HomeCardProps = {
  investorName: string;
  dashboardData: any;
  shortName: string;
  images: any;
  unreadNotificationCount: number;
  onOpenDrawer: () => void;
  onOpenNotifications: () => void;
};

const HomeCard: React.FC<HomeCardProps> = (props: HomeCardProps) => {
  // useState variables
  const [dashboardData, setDashboardData] = useState<any>({});
  const [xirrStatus, setXirrStatus] = useState<boolean>(true);

  useEffect(() => {
    setDashboardData(props.dashboardData);
  }, [props.dashboardData]);

  //Function to handle the notification
  const _handleNotification = () => {
    props?.onOpenNotifications();
  };

  // Function - handle drawer
  const _handleDrawer = () => {
    props.onOpenDrawer();
  };

  // Function - handle xirr
  const _handleXirr = () => {
    setXirrStatus(!xirrStatus);
  };
  return (
    <View>
      <ImageBackground
        source={Images.home_background}
        style={[
          Styles.flexOne,
          Styles.borderBottomRightRadius24,
          Styles.borderBottomLeftRadius24,
          Styles.overFlow,
        ]}
      >
        <SafeAreaView edges={['top']}>
          <View
            style={[
              Styles.paddingTop12,
              Styles.paddingHorizontal16,
              Styles.row,
              Styles.spaceBetween,
              Styles.alignItemsCenter,
            ]}
          >
            <View style={[Styles.row, Styles.alignItemsCenter]}>
              <Image
                source={Images.logo_text}
                style={[Styles.Height29, Styles.Width112, Styles.resizeModeContain]}
              />
            </View>

            <View style={[Styles.row]}>
              <TouchableOpacity activeOpacity={0.7} onPress={() => _handleNotification()}>
                {props.unreadNotificationCount > 0 ? (
                  <Image
                    source={Images.unread_notification}
                    style={[Styles.Width24, Styles.Height24, Styles.marginRight16]}
                    resizeMode="contain"
                  />
                ) : (
                  <Icon
                    name={'notification-r'}
                    size={scaleWidth(24)}
                    color={COLORS.WHITE}
                    style={[Styles.marginRight16]}
                  />
                )}
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.7}
                style={[
                  Styles.HeightWidth28,
                  Styles.center,
                  Styles.HeightWidth28,
                  Styles.backgroundColorMagicMint,
                  Styles.borderRadius48,
                ]}
                onPress={() => _handleDrawer()}
              >
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.poppinsSemiBold,
                    Styles.colorLightBlack,
                    Styles.textAlignCenter,
                    // Styles.paddingTop2,
                  ]}
                >
                  {props.shortName}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={[Styles.paddingTop12]}>
            <View style={[Styles.row, Styles.paddingHorizontal16, Styles.alignSelfCenter]}>
              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.poppinsRegular,
                  Styles.colorWhite,
                  Styles.textAlignCenter,
                ]}
              >
                Hi, {props.investorName}!
              </Text>

              <Image
                source={Images.hand}
                style={[Styles.Height18, Styles.Width20, Styles.resizeModeContain]}
              />
            </View>
          </View>

          <View style={[Styles.paddingTop10, Styles.paddingHorizontal50]}>
            <Text
              style={[
                Styles.fontSize16,
                Styles.lineHeight20,
                Styles.poppinsMedium,
                Styles.colorWhite,
                Styles.textAlignCenter,
              ]}
            >
              {`Build your wealth with the world's`}{' '}
              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight20,
                  Styles.poppinsMedium,
                  Styles.colorKeyLime,
                ]}
              >
                best funds
              </Text>
            </Text>
          </View>

          <View style={[Styles.center, Styles.paddingTop14]}>
            {props?.images && props?.images?.length > 0 && (
              <AnimationBubble images={props.images} />
            )}
          </View>

          <View style={[Styles.paddingTop12, Styles.center]}>
            <Image source={Images.ellipse} style={[Styles.Height36, { width: 200 }]} />
          </View>

          <View style={[Styles.padding16, Styles.center, { marginTop: -30 }, Styles.marginBottom8]}>
            <HomeDashboardCard
              type={1}
              currentValue={dashboardData.current_value}
              oneDayReturn={dashboardData.one_day_return_amount}
              oneDayReturnPercentage={dashboardData.one_day_return_percentage}
              investedAmount={dashboardData.invested_amount}
              returnAmount={dashboardData.returns}
              returnPercentage={dashboardData.returns_percentage}
              xirrStatus={xirrStatus}
              onClick={_handleXirr}
            />
          </View>
        </SafeAreaView>
      </ImageBackground>
    </View>
  );
};

export default HomeCard;
