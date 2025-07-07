/*
 *   File : web-view.tsx
 *   Author URI : https://evoqins.com
 *   Description : Common webview screen
 *   Integrations : react-native-webview
 *   Version : v1.1
 */

import React, { useState, createRef, useRef } from 'react';
import { View, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { WebView } from 'react-native-webview';
import Toast from 'react-native-toast-message';

// manual imports
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
// import { ToastView } from "../../Components/Toast";
import { CustomNavBar } from '../../Component/Header';

// Define the type for navigation props
type WebviewRouteProps = RouteProp<any, any>;

// Define the type for component props
type WebviewProps = {
  route: WebviewRouteProps;
};

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'home-screen': undefined;
  orders: { tab: string };
};

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

export default function Webview(props: WebviewProps): React.JSX.Element {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  // reference declarations
  const webViewRef = createRef();
  const statusUpdatedRef = useRef<boolean>(false);

  // useState variables
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [type, setType] = useState<number>(props.route.params?.type);
  const [webUrl, setWebUrl] = useState<string>(props.route.params?.url);
  const [title, setTitle] = useState<string>(props.route.params?.title);
  const [orderStatus, setOrderStatus] = useState<number | null>(null);
  const [orderStatusModalVisible, setOrderStatusModalVisible] = useState<boolean>(false);
  const [eSignModalVisible, setESignModalVisible] = useState<boolean>(false);

  return (
    <SafeAreaView
      style={[Styles.flexOne, Styles.backgroundColorBlack]}
      forceInset={CONSTANTS.forceInset}
    >
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />

      {/* navigation bar */}
      <View style={[Styles.paddingHorizontal16]}>
        <CustomNavBar navigationEnabled={true} title="Autopay details" />
      </View>

      {/* webview */}
      <View style={[Styles.flexGrowOne, Styles.backgroundColorBlack]}>
        {/* <WebView ref={webViewRef}
                    renderLoading={true}
                    style={[Styles.backgroundColorLightBlue]}
                    ignoreSslError={true}
                    javaScriptEnabled={true}
                    domStorageEnabled={true}
                    incognito={true}
                    source={{ uri: webUrl }}
                    onNavigationStateChange={async (navState) => {
                        if (type == 2) {
                            return;
                        }
                        var url = navState.url;
                        let url_status = '';
                        let additional_param_status = url.search('&');

                        url = url.split("?");

                        if (additional_param_status != -1) {                    // => failure block
                            url = url.length > 1 && url[1].split("&");
                            url_status = url[0];
                            url_status = url_status.split("=")[1];
                        } else {                                                // => success block
                            url = url.length > 1 && url[1].split("=");
                            url_status = url.length > 1 && url[1];
                        };

                        if (url.length > 1 && url_status == "SUCCESS") {
                            console.log('url_status |', url_status);
                            setTimeout(() => {
                                if (statusUpdatedRef.current == true) {
                                    return;             // once the status in the url is updated, stop listening to the status
                                }

                                if (type == 1) {
                                    _showToastMessage(url_status, null);
                                    _onFinishMandate();
                                } else if (type == 3) {
                                    setOrderStatus(1);
                                    setOrderStatusModalVisible(true);
                                } else if (type == 4) {
                                    setESignModalVisible(true);
                                }
                                statusUpdatedRef.current = true;    // after completing the actions, stop actions after status
                            }, 2000);
                        } else if (url.length > 1 && url_status == "FAILURE") {
                            console.log('url_status |', url_status);
                            setTimeout(() => {
                                if (statusUpdatedRef.current == true) {
                                    return;             // once the status in the url is updated, stop listening to the status
                                }

                                let url_message = url.length > 1 && url[1].split("=");
                                url_message = url_message.length > 1 ? decodeURI(url_message[1]) : 'mandate creation failed, please try again later';

                                if (type == 1) {
                                    _showToastMessage(url_status, url_message);
                                    _onFinishMandate();
                                } else if (type == 3) {
                                    setOrderStatus(2);
                                    setOrderStatusModalVisible(true);
                                } else if (type == 4) {         // if e-sign fails going back to home screen
                                    _handleEsignSubmit();
                                }
                                statusUpdatedRef.current = true;    // after completing the actions, stop actions after status
                            }, 2000);
                        }
                    }} /> */}
      </View>
    </SafeAreaView>
  );
}

export default Webview;
