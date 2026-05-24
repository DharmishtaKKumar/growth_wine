/*
 *   File : web-view.tsx
 *   Author URI : https://evoqins.com
 *   Description : Common webview screen
 *   Integrations : react-native-webview
 *   Version : v1.1
 */
import React, { useEffect, useState, useRef, createRef } from 'react';
import { BackHandler, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackActions, useNavigation } from '@react-navigation/native';
import { RouteProp } from '@react-navigation/native';
import { WebView } from 'react-native-webview';
import Toast from 'react-native-toast-message';

import { Styles } from '../../../Theme';
import { AccountStatus, DeleteModal, StatusModal, SuccessModal } from '../../Component/Modal';
import { StackNavigationProp } from '@react-navigation/stack';
import { Service } from '../../../Service';
import Images from '../../../Assets/Images';
import { CustomNavBar } from '../../Component/Header';

type RootStackParamList = {
  'kyc-summary': undefined;
  home: undefined;
  success: undefined;
  'digi-locker': undefined;
  'e-sign': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

type WebViewRouteProp = RouteProp<any, any>;

type WebViewProps = {
  route: WebViewRouteProp;
};

const Webviews: React.FC<WebViewProps> = (props: WebViewProps) => {
  const navigation = useNavigation<NavigationType>();
  const webViewRef = createRef();

  const [webUrl, setWebUrl] = useState<string>(props.route.params?.url);
  const [callbackUrl, setCallbackUrl] = useState<string>(props.route.params?.callback_url);
  const [type, setType] = useState<string>(props.route.params?.type);
  // const [flow] = useState<string>(props.route.params?.flow);
  // const [failureMessage, setFailureMessage] = useState<string>('');
  const [esignStatusModal, setEsignStatusModal] = useState<boolean>(false);
  const failureMessageRef = useRef<string>('');
  const [successModalStatus, setSuccessModalStatus] = useState<boolean>(false);
  const [failureModal, setFailureModal] = useState<boolean>(false);
  const [orderId] = useState<number>(props?.route?.params?.order_id);
  const [mandateId] = useState<number>(props?.route?.params?.mandate_id);
  const [statusModal, setStatusModal] = useState<boolean>(false);

  // useEffect(() => {
  //   // if (props?.route?.params?.type === 'PAYMENT') {
  //   //   // _getPaymentStatus(props?.route?.params?.order_id, 'SUCCESS');
  //   // } else if (props?.route?.params?.type === 'MANDATE') {
  //   //   // _getMandateStatus(props?.route?.params?.mandate_id);
  //   // }
  //   setStatusModal(true);
  // }, []);

  useEffect(() => {
    setType(props.route.params?.type);
    setWebUrl(props.route.params?.url);
    setCallbackUrl(props.route.params?.callback_url);
    console.log(callbackUrl);
  }, [props.route.params?.type, props.route.params?.url, props.route.params?.callback_url]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackButtonClick);
    return () => {
      backHandler.remove();
    };
  }, [type]);

  //Function to handle the success modal
  const _handleClose = (id: number) => {
    if (id == 1) {
      setSuccessModalStatus(false);
    } else {
      setFailureModal(false);
    }

    navigation.popToTop();
  };

  // Function - handle close delete modal
  const _handlePaymentStatus = (id: number) => {
    setStatusModal(false);
    if (id == 1) {
      if (type == 'PAYMENT') {
        _getPaymentStatus(orderId, 'SUCCESS');
      } else {
        _getMandateStatus(mandateId, 'SUCCESS');
      }
    } else {
      if (type == 'PAYMENT') {
        _getPaymentStatus(orderId, 'FAILED');
      } else {
        _getMandateStatus(mandateId, 'FAILED');
      }
    }
  };

  // Function - handle retry
  const _handleRetry = () => {
    setFailureModal(false);
    setStatusModal(false);
    navigation.goBack();
  };

  //Function to handle the primary button of success modal
  const _handleSuccessPrimary = () => {
    setSuccessModalStatus(false);
    if (type == 'MANDATE') {
      navigation.goBack();
    } else {
      navigation.dispatch(StackActions.popToTop());
      if (type == 'PAYMENT') {
        navigation.navigate('order-list');
      }
    }
  };

  function handleBackButtonClick() {
    if (type === 'ADHAR') {
      navigation.navigate('kyc-summary');
    } else {
      navigation.goBack();
    }
    return true;
  }

  // Async WebView URL handler
  const handleWebNavigation = async (navState: any) => {
    console.log('type is:::', type);
    if (props?.route?.params?.type === 'PAYMENT') {
      const url = navState.url;
      if (url == callbackUrl) {
        _getPaymentStatus(orderId);
      }
      return;
    }
    if (props?.route?.params?.type === 'MANDATE') {
      const url = navState.url;
      if (url == callbackUrl) {
        _getMandateStatus(mandateId);
      }
      return;
    }

    try {
      console.log('navState ::', JSON.stringify(navState));
      let url = navState.url;
      const additional_param_status = url.search('&');
      let url_status = '';
      let url_type = '';

      url = url.split('?');

      if (additional_param_status != -1) {
        url = url.length > 1 && url[1].split('&');
        url_status = url[0];
        url_status = url_status.split('=')[1];
      } else {
        url = url.length > 1 && url[1].split('=');
        url_status = url[1];
      }

      console.log('url_status ===>', url_status, 'type ===>', type);

      if (url.length >= 1 && url_status === 'SUCCESS') {
        if (url.length > 2) {
          url_type = url[2];
          url_type = url_type.split('=')[1];
          console.log(url_type);
        }

        if (type === 'ADHAR') {
          console.log('Aadhaar success flow');
          setTimeout(() => {
            navigation.replace('success');
          }, 500);
        } else if (type === 'E-SIGN') {
          console.log('E-Sign success flow');
          setEsignStatusModal(true);
        }
      } else if (url.length > 1 && url_status === 'FAILURE') {
        let url_message = url.length > 1 && url[1].split('=');
        url_message = url_message.length > 1 ? decodeURI(url_message[1]) : '';

        console.log(`${type} failed with message:`, url_message);
        // setFailureMessage(url_message);
        failureMessageRef.current = url_message;

        if (type === 'ADHAR') {
          setTimeout(() => {
            navigation.replace('digi-locker');
          }, 500);
        } else if (type === 'E-SIGN') {
          setTimeout(() => {
            navigation.replace('e-sign');
          }, 500);
        }
      }
    } catch (err) {
      console.error('Error parsing URL:', err);
      Toast.show({ type: 'failure', text1: 'Something went wrong, please try again.' });
    }
  };

  const handleStatusModalPress = () => {
    setEsignStatusModal(false);
    navigation.dispatch(StackActions.popToTop());
  };

  // API Function - get payment status
  async function _getPaymentStatus(order_id: number) {
    const get = false;
    const api = 'payment/status';
    const token = null;
    const params = {
      order_id: order_id ? order_id : orderId,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), JSON.stringify(params));
      if (response.status_code == 200) {
        if (response?.data?.status == true) {
          setSuccessModalStatus(true);
        } else {
          setFailureModal(true);
        }
      }
    } catch (err) {
      console.log('Something went wrong', err);
    }
  }

  // API Function - get mandate status
  async function _getMandateStatus(mandate_id: number) {
    const get = false;
    const api = 'mandate/status';
    const token = null;
    const params = {
      mandate_id: mandate_id ? mandate_id : mandateId,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), JSON.stringify(params));
      if (response.status_code == 200) {
        if (response?.data?.status == true) {
          setSuccessModalStatus(true);
        } else {
          setFailureModal(true);
        }
      }
    } catch (err) {
      console.log('Something went wrong', err);
    }
  }

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}>
      <View style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}>
        <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
          <CustomNavBar
            type={1}
            title=""
            navigationEnabled={true}
            paddingBottom={true}
            onPress={handleBackButtonClick}
          />
        </View>
        <WebView
          ref={webViewRef}
          source={{ uri: webUrl }}
          javaScriptEnabled
          domStorageEnabled
          incognito
          onNavigationStateChange={handleWebNavigation}
        />
      </View>

      {/* E-Sign Success Modal */}
      {esignStatusModal && (
        <AccountStatus
          visible={esignStatusModal}
          type={5}
          onClose={() => setEsignStatusModal(false)}
          onProceed={handleStatusModalPress}
        />
      )}

      {successModalStatus && (
        <SuccessModal
          show={successModalStatus}
          content={type == 'MANDATE' ? 'Mandate created successfully' : 'Payment successful'}
          message={type == 'MANDATE' ? 'Mandate created' : 'Payment is successfully done'}
          label={'Go back'}
          onClose={() => _handleClose(1)}
          onPress={_handleSuccessPrimary}
        />
      )}
      {failureModal && (
        <DeleteModal
          type={1}
          title={type == 'MANDATE' ? 'Mandate creation failed' : 'Payment failed'}
          show={failureModal}
          image={Images.caution_2}
          message={
            type == 'MANDATE'
              ? 'Failed to create mandate. Please try again!'
              : 'Payment failed. Please try again!'
          }
          cancelLabel="Cancel"
          label="Retry"
          onCancel={() => _handleClose(2)}
          onProceed={_handleRetry}
        />
      )}
      {statusModal && (
        <StatusModal
          visible={statusModal}
          type={type}
          onSuccess={() => _handlePaymentStatus(1)}
          onFailed={() => _handlePaymentStatus(2)}
          onClose={_handleRetry}
        />
      )}
    </SafeAreaView>
  );
};

export default Webviews;
