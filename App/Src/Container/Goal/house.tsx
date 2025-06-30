/*
    File : house.tsx
    Author URI : https://evoqins.com
    Description : house goal screen
    Integrations : react-native-toast-message
    Version : v1.1
*/

import React, { useRef, useEffect, useState, } from 'react';
import { SafeAreaView, KeyboardAvoidingView, ScrollView, Platform, StatusBar, View, Text, TextInput, Image, Keyboard } from 'react-native';
import { useNavigation, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Toast from 'react-native-toast-message';

// manual imports
import { Styles, CONSTANTS, COLORS } from '../../../Theme';

// Define the type for navigation props
type HouseRouteProps = RouteProp<any, any>;

// Define the type for component props
type HouseProps = {
    route: HouseRouteProps;
}

// Define the parameter types for each screen in the stack
type RootStackParamList = {
    invest: {
        from: 'goal',
        data: {}
    };
    personalDetail: undefined
};

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

export default function House(props: HouseProps): React.JSX.Element {

    // navigation declaration
    const navigation = useNavigation<NavigationType>();
    
    return (
        <SafeAreaView style={[Styles.flexOne,]}
            forceInset={[CONSTANTS.forceInset]}>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                enabled={true}
                style={[Styles.flexGrowOne]}>

              <View>
                <Text>
                    sdhckjdsc
                </Text>
              </View>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}