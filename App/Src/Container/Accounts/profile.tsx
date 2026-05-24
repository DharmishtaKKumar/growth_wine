/*
 *   File : profile.tsx
 *   Author URI : https://evoqins.com
 *   Description : profile screen
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image, Platform } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

// manual imports
import { COLORS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import LinearGradient from 'react-native-linear-gradient';
import { ScrollView } from 'react-native';
import { ImageBackground } from 'react-native';
import Images from '../../../Assets/Images';
import { Statusbar } from '../../Component/Statusbar';
import COLOUR from '../../../Theme/colors';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { ImageSelector } from '../../Component/Modal';
import { AwsService, Service } from '../../../Service';
import { ScreenLoader } from '../../Component/Others';
import { Store } from '../../../Store';
import { _getProfile } from '../../../Helper';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'update-address': { type: number };
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const Profile: React.FC = () => {
  const navigation = useNavigation<NavigationType>();
  const insets = useSafeAreaInsets();

  // useState variables
  const [profileData, setProfileData] = useState<any>({});
  const [fileName, setFileName] = useState<string>('');
  const [fileLoading, setFileLoading] = useState<boolean>(false);
  const [selectorModalVisible, setSelectorModalVisible] = useState<boolean>(false);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);

  useEffect(() => {
    _getProfileData();
  }, []);

  const _goBack = () => navigation.goBack();

  // Function - handling navigation
  const _handleAddEmail = () => {
    console.log('add email');
  };

  // handle image selector open
  function _handlePhotoEdit() {
    setSelectorModalVisible(true);
  }

  // handle image modal close
  function _handleCloseImageSelector() {
    setSelectorModalVisible(false);
    setFileName('');
  }

  // handle image select action (camera or gallery)
  function _handleImageSelect(id: number) {
    setSelectorModalVisible(false);
    if (id === 1) {
      _handleCamera();
    } else {
      _handleFileSelection();
    }
  }

  // handle camera capture
  async function _handleCamera() {
    const option = {
      saveToPhotos: true,
      mediaType: 'photo',
      includeBase64: false,
    };
    try {
      const document = await launchCamera(option);
      const file = {
        name: document != undefined && document.assets[0].fileName,
        uri: document.assets[0].uri,
        type: document.assets[0].type,
      };
      if (document.assets[0].fileSize > 5000000) {
        Toast.show({ type: 'failure', text1: 'Image should not be greater than 5mb' });
      } else {
        setFileLoading(true);
        // setPreviewChatImage(file.uri);
        _uploadFile(file);
      }
    } catch (error) {
      console.log('error filePicker || catch ||', error);
      // Toast.show({ type: 'failure', text1: error });
    }
  }

  // handle file selection (gallery)
  async function _handleFileSelection() {
    const options = {
      saveToPhotos: true,
      mediaType: 'photo',
      includeBase64: false,
    };

    // image upload
    try {
      setTimeout(
        async () => {
          const document = await launchImageLibrary(options);
          const file = {
            name: document != undefined && document.assets[0].fileName,
            uri: document.assets[0].uri,
            type: document.assets[0].type,
          };
          if (document.assets[0].fileSize > 5000000) {
            Toast.show({ type: 'failure', text1: 'Image should not be greater than 5mb' });
          } else {
            setFileLoading(true);
            // setPreviewChatImage(file.uri);
            _uploadFile(file);
          }
        },
        // Platform.OS == 'android' ? 0 : 1000,
      );
    } catch (error) {
      // console.log('error filePicker || catch ||', error);
      Toast.show({ type: 'failure', text1: error });
    }
  }

  // handle navigation
  const _handleEditButton = (id: number) => navigation.navigate('update-address', { type: id });

  // Define drawer item props object type
  type ProfileItemProps = {
    title: string;
    data: string;
    edit: boolean;
    // email: boolean;
    onEdit: () => void;
  };

  // INLINE- COMPONENT drawer
  const ProfileDetails = (props: ProfileItemProps) => {
    return (
      <View>
        <View
          style={[
            Styles.row,
            Styles.spaceBetween,
            Styles.marginVertical16,
            Styles.marginHorizontal16,
          ]}
        >
          <View>
            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.poppinsRegular,
                Styles.colorGraniteGray,
              ]}
            >
              {props.title}
            </Text>

            <View style={[Styles.paddingTop8]}>
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.poppinsRegular,
                  Styles.colorBlack,
                  Styles.Width250,
                ]}
              >
                {props.data}
              </Text>
            </View>
          </View>

          {/* {props.email == true && (
            <TouchableOpacity
              activeOpacity={0.8}
              style={[
                Styles.Height26,
                Styles.paddingHorizontal12,
                Styles.borderRadius82,
                Styles.backgroundColorLavender,
                Styles.alignSelfCenter,
              ]}
              onPress={() => _handleAddEmail()}
            >
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.paddingTop6,
                  Styles.lineHeight14,
                  Styles.colorWhite,
                  Styles.poppinsMedium,
                  Styles.textAlignCenter,
                ]}
              >
                Add email
              </Text>
            </TouchableOpacity>
          )} */}

          {props.edit == true && (
            <TouchableOpacity
              activeOpacity={0.8}
              style={[Styles.alignSelfCenter]}
              onPress={() => props.onEdit(props.title)}
            >
              <Icon name={'pencil'} size={scaleWidth(16)} color={COLOUR.LAVENDER} />
            </TouchableOpacity>
          )}
        </View>
        <View style={[Styles.Height1, Styles.Width360, Styles.backgroundAmercianSilver]} />
      </View>
    );
  };

  // API - get profile
  async function _getProfileData() {
    try {
      const auth_token = Store.getState().Reducer.USER_TOKEN;
      const response = await _getProfile(auth_token);

      if (response.status_code === 200) {
        setProfileData(response?.data);
        setFileName(response?.data?.profile_image);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log(err);
      setScreenLoader(false);
    }
  }

  // API Function - upload image
  const _uploadProfileImage = async (image_url: any) => {
    setFileLoading(true);
    const api = 'profile/update-image';
    const isGet = false;
    const token = null;
    const params = {
      image_url: image_url,
    };

    try {
      const response = await Service(isGet, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code === 200) {
        Toast.show({ type: 'success', text1: 'Profile image updated successfully' });
        _getProfileData();
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
      }
      setFileLoading(false);
    } catch (error) {
      console.log('Upload error |', error);
      setFileLoading(false);
    }
  };

  const _uploadFile = async (file: any) => {
    const api = 'general/upload';
    const isGet = false;
    const params = {
      type: 'image/jpeg',
      file: file.name,
      is_public: false,
    };
    try {
      const response = await Service(isGet, api, params);
      console.log(
        'general/upload aws response ::',
        JSON.stringify(response),
        'params:::',
        JSON.stringify(params),
      );
      if (response.status_code == 200) {
        const aws_fields = response?.data?.upload_info?.fields;
        const aws_url = response?.data?.upload_info?.url;
        try {
          const awsResponse = await AwsService(aws_fields, file, aws_url);
          if (awsResponse?.status == 'ok') {
            setFileName(file.name);
            setFileLoading(false);
            _uploadProfileImage(response?.data?.view_info);
          } else {
            Toast.show({ type: 'failure', text1: awsResponse?.message });
            setFileName('');
            setFileLoading(false);
          }
        } catch (error) {
          Toast.show({ type: 'failure', text1: error });
          setFileName('');
          setFileLoading(false);
        }
      } else {
        Toast.show({ type: 'failure', text1: error });
        setFileLoading(false);
        setFileName('');
      }
    } catch (error) {
      console.log(api + ' error |', error);
      setFileLoading(false);
    }
  };

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
      edges={Platform.OS === 'ios' ? [] : ['top']}
    >
      {/* status bar */}
      <Statusbar type={3} />

      {screenLoader == true ? (
        <View style={[Styles.flexOne, Styles.center]}>
          <ScreenLoader type={2} />
        </View>
      ) : (
        <>
          <ScrollView
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            style={[Styles.backgroundColorWhite, Styles.flexOne]}
            overScrollMode="never"
            showsVerticalScrollIndicator={false}
          >
            <LinearGradient
              colors={['#0F0F0F', '#251641', '#572FA4']}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
              style={[
                Styles.flexOne,
                Styles.borderBottomRightRadius16,
                Styles.borderBottomLeftRadius16,
              ]}
            >
              <ImageBackground
                source={Images.screen_background}
                style={[
                  Styles.flexOne,
                  Styles.borderBottomRightRadius16,
                  Styles.borderBottomLeftRadius16,
                  { overflow: 'hidden' },
                ]}
              >
                {/* navigation bar */}
                <View
                  style={[
                    Styles.rowCenter,
                    Styles.paddingBottom16,
                    Styles.paddingTop12,
                    Styles.paddingHorizontal16,
                    Platform.OS === 'ios' && { paddingTop: insets.top + 12 },
                  ]}
                >
                  <View style={[Styles.marginRight16]}>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={_goBack}
                      hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                      style={[]}
                    >
                      <Icon name={'back-arrow'} size={scaleWidth(20)} color={COLORS.WHITE} />
                    </TouchableOpacity>
                  </View>

                  <Text
                    style={[
                      Styles.poppinsMedium,
                      Styles.fontSize16,
                      Styles.lineHeight24,
                      Styles.colorWhite,
                    ]}
                    numberOfLines={1}
                  >
                    Account details
                  </Text>
                </View>
                <View
                  style={[
                    Styles.paddingTop32,
                    Styles.row,
                    Styles.justifyCenter,
                    Styles.paddingHorizontal16,
                  ]}
                >
                  {profileData?.profile_image ? (
                    <View
                      style={[
                        Styles.center,
                        Styles.HeightWidth56,
                        Styles.backgroundColorMagicMint,
                        Styles.borderRadius48,
                        Styles.marginRight24,
                      ]}
                    >
                      {fileLoading == true ? (
                        <ScreenLoader type={2} />
                      ) : (
                        <Image
                          source={{ uri: fileName }}
                          style={[Styles.borderRadius48, Styles.HeightWidth56]}
                        />
                      )}
                    </View>
                  ) : (
                    <View
                      style={[
                        Styles.center,
                        Styles.HeightWidth56,
                        Styles.backgroundColorMagicMint,
                        Styles.borderRadius48,
                        Styles.marginRight24,
                      ]}
                    >
                      {fileLoading == true ? (
                        <ScreenLoader type={2} />
                      ) : (
                        <Text
                          style={[
                            Styles.fontSize32,
                            Platform.OS == 'android' && Styles.lineHeight30,
                            Styles.poppinsBold,
                            Styles.colorLightBlack,
                            Styles.textAlignCenter,
                          ]}
                        >
                          {profileData?.short_name}
                        </Text>
                      )}
                    </View>
                  )}
                </View>
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    Styles.borderWidth1,
                    Styles.marginBottom24,
                    Styles.borderColorLavender,
                    Styles.HeightWidth22,
                    Styles.borderRadius56,
                    Styles.alignSelfCenter,
                    Styles.marginLeft10,
                    Styles.backgroundColorWhite,
                    Styles.marginTopMinus16,
                    Styles.justifyCenter,
                  ]}
                  onPress={() => _handlePhotoEdit()}
                >
                  <Icon
                    name={'pencil'}
                    size={scaleWidth(10)}
                    color={COLOUR.LAVENDER}
                    style={[Styles.alignSelfCenter, Styles.paddingTop2]}
                  />
                </TouchableOpacity>
                {/* </View> */}
              </ImageBackground>
            </LinearGradient>

            <View style={[Styles.marginBottom24]}>
              <ProfileDetails
                title={'Full name'}
                data={profileData?.name ? profileData?.name : '-'}
              />
              <ProfileDetails
                title={'Date of birth'}
                data={profileData?.formated_dob ? profileData?.formated_dob : '-'}
              />
              <ProfileDetails
                title={'Mobile number'}
                data={profileData?.phone?.phone_number ? profileData?.phone?.phone_number : '-'}
              />
              <ProfileDetails
                title={'Email'}
                data={profileData?.email ? profileData?.email : '-'}
              />
              <ProfileDetails
                title={'PAN'}
                data={profileData?.masked_pan ? profileData?.masked_pan : '-'}
              />
              <ProfileDetails
                title={'Gender'}
                data={profileData?.gender ? profileData?.gender : '-'}
              />
              <ProfileDetails
                title={'Permanent address'}
                data={profileData?.permanent_address ? profileData?.permanent_address : '-'}
                edit={false}
                // onEdit={() => _handleEditButton(1)}
              />
              <ProfileDetails
                title={'Communication address'}
                data={profileData?.communication_address ? profileData?.communication_address : '-'}
                edit={false}
                // onEdit={() => _handleEditButton(2)}
              />
              <ProfileDetails
                title={'Marital status'}
                data={profileData?.marital_status ? profileData?.marital_status : '-'}
              />
            </View>
          </ScrollView>
        </>
      )}

      {/* image selector modal */}
      {selectorModalVisible && (
        <ImageSelector
          show={selectorModalVisible}
          onSelect={_handleImageSelect}
          onClose={_handleCloseImageSelector}
        />
      )}
    </SafeAreaView>
  );
};

export default Profile;
