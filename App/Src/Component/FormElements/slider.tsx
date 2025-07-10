/*
 *   File : slider.tsx
 *   Author URI : https://evoqins.com
 *   Description : slider component
 *   Integrations : @ptomasroos/react-native-multi-slider
 *   Version : v1.1
 */

import React, { useEffect } from 'react';
import { View, Text, Image } from 'react-native';
import MultiSlider from '@ptomasroos/react-native-multi-slider';

// manual imports
import { Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
// import { _amountInWords } from "../../../Helper/converter";

// Define slider props data object
type SliderProps = {
  type: number;
  title: string;
  min: number;
  max: number;
  values: any;
  sliderLength: number;
  step: number;
  isMandatory: boolean;
  error?: string;
  valueType?: string;
  onValuesChange: (data: any) => void;
};

export default function Slider(props: SliderProps): React.JSX.Element {
  useEffect(() => {
    console.log('max value ::=>', props.max);
  }, [props.max]);

  // handling slider
  const _handleSlider = (data: any) => {
    props.onValuesChange(data[0]);
  };

  // custom marker of slider
  const CustomMarker = () => {
    return (
      <View
        style={[
          Styles.Height20,
          Styles.Width20,
          Styles.marginLeft10,
          props.max == props.values && Styles.marginRight24,
        ]}
      >
        <Image
          source={Images.slider_marker}
          // defaultSource={require('../../../Assets/images/knob.png')}
          style={[{ height: '100%', width: '100%' }]}
          resizeMode="contain"
        />
      </View>
    );
  };

  return (
    <>
      <View style={[props.type == 1 && [Styles.row, Styles.spaceBetween, Styles.rowCenter]]}>
        <Text
          style={[Styles.fontSize12, Styles.lineHeight16, Styles.poppinsRegular, Styles.colorBlack]}
        >
          {props.title}
          {props.isMandatory && <Text style={[Styles.colorErrorRed]}> *</Text>}
        </Text>
        <View
          style={[
            Styles.row,
            props.type == 2 ? Styles.Width294 : Styles.Width114,
            Styles.spaceBetween,
            Styles.borderWidth1,
            Styles.borderRadius8,
            Styles.borderColorGrey,
            props.type == 2 && Styles.backgroundColorWhite,
            Styles.padding8,
          ]}
        >
          <Text
            style={[
              Styles.fontSize12,
              Styles.lineHeight16,
              props.type == 1 ? Styles.poppinsSemiBold : Styles.poppinsRegular,
              props.type == 1 ? Styles.colorBlack : Styles.colorLightGrey,
            ]}
          >
            {props.values}
          </Text>
          <Text
            style={[
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.poppinsMedium,
              Styles.colorBlack,
            ]}
          >
            {props.valueType == 'year' ? (props.values <= 1 ? 'year' : 'years') : '%'}
          </Text>
        </View>
      </View>
      <View style={[]}>
        <MultiSlider
          min={props.min}
          max={props.max}
          values={props.values}
          sliderLength={props.sliderLength}
          allowOverlap={true}
          isMarkersSeparated={false}
          trackStyle={[Styles.borderRadius4, Styles.Height4]}
          selectedStyle={[Styles.backgroundPrimaryColor]}
          unselectedStyle={[Styles.backgroundColorMagnolia]}
          step={props.step}
          markerOffsetY={8.5}
          containerStyle={[Styles.Height33]}
          markerContainerStyle={[Styles.Height32, Styles.Width40]}
          customMarker={CustomMarker}
          onValuesChange={_handleSlider}
        />

        <View style={[Styles.row, Styles.spaceBetween, Styles.marginTopMinus6]}>
          <Text
            style={[
              Styles.fontSize10,
              Styles.lineHeight12,
              Styles.poppinsRegular,
              Styles.colorBlack,
            ]}
          >
            {props.min}
            {props.valueType == 'year' ? (props.min == 1 ? ' yr' : ' yrs') : '%'}
          </Text>
          <Text
            style={[
              Styles.fontSize10,
              Styles.lineHeight12,
              Styles.poppinsRegular,
              Styles.colorBlack,
            ]}
          >
            {props.max}
            {props.valueType == 'year' ? (props.max == 1 ? 'yr' : 'yrs') : '%'}
          </Text>
        </View>
        {props.error && (
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize12,
              Styles.lineHeight20,
              Styles.colorErrorRed,
            ]}
            numberOfLines={1}
          >
            {'* '}
            {props.error}
          </Text>
        )}
      </View>
    </>
  );
}
