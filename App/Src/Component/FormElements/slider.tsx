/*
 *   File : slider.tsx
 *   Author URI : https://evoqins.com
 *   Description : slider component
 *   Integrations : @ptomasroos/react-native-multi-slider
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, Image } from 'react-native';
import MultiSlider from '@ptomasroos/react-native-multi-slider';

// manual imports
import { COLORS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { _formatAmount, _formatToRupees } from '../../../Helper/converter';
import { TextInput } from 'react-native';
import { scaleWidth } from '../../../Helper/responsive';
// import { scaleWidth } from '../../../Helper/responsive';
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
  const [inputValue, setInputValue] = useState(String(props.values));
  const [focusId, setFocusId] = useState<string>('');

  useEffect(() => {
    setInputValue(String(props.values));
  }, [props.values]);

  useEffect(() => {
    console.log('max value ::=>', props.max);
  }, [props.max]);

  // handling slider
  const _handleSlider = (data: any) => {
    props.onValuesChange(data[0]);
  };

  // Function - handle on change text
  const _handleOnChangeText = (val: any) => {
    console.log(inputValue);
    console.log('value in the input:', val);
    let new_val = val?.toString().replace(/[^0-9.]/g, '') ?? ''; // remove special characters
    new_val = new_val?.replace(/^0+/, '') ?? ''; // remove leading zeros

    // Ensure only one decimal point
    const decimal_matches = new_val.match(/\./g);
    if (decimal_matches && decimal_matches.length > 1) {
      new_val = new_val.slice(0, new_val.lastIndexOf('.'));
    }

    if (val === '') {
      setInputValue('');
      props.onValuesChange(0); // empty input => treat as 0
    } else if (val === '.') {
      setInputValue('0.');
      props.onValuesChange(0); // optional: treat as 0
    } else {
      setInputValue(new_val);
      const parsed = parseFloat(new_val);
      if (!isNaN(parsed)) {
        props.onValuesChange(parsed);
      }
    }
  };

  // Function - on focus
  const _onFocusAnimation = (val: string) => {
    console.log(focusId);
    setFocusId(val);
  };

  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // custom marker of slider
  const CustomMarker = () => {
    return (
      <View
        style={[
          props.type == 4 ? Styles.HeightWidth40 : Styles.HeightWidth20,
          // Styles.marginLeft10,
          // props.max == props.values && Styles.marginRight24,
          // { margin: scaleWidth(2) },
        ]}
      >
        <Image
          source={props.type == 4 ? Images.slider_marker_2 : Images.slider_marker}
          // defaultSource={require('../../../Assets/images/knob.png')}
          style={[Styles.FullHeight, Styles.FullWidth, Styles.resizeModeContain]}
        />
      </View>
    );
  };

  return (
    <>
      {props.type != 4 ? (
        <View style={[props.type == 1 && [Styles.rowSpaceCenter, Styles.flexOne]]}>
          <Text
            style={[
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.poppinsRegular,
              Styles.colorBlack,
              Styles.flexOne,
            ]}
            numberOfLines={2}
          >
            {props.title}
            {props.isMandatory && <Text style={[Styles.colorErrorRed]}> *</Text>}
          </Text>
          <View
            style={[
              Styles.rowCenter,
              props.type == 2 ? Styles.Width294 : Styles.Width114,
              Styles.spaceBetween,
              Styles.borderWidth1,
              Styles.borderRadius8,
              Styles.borderColorGrey,
              props.type == 2 && Styles.backgroundColorWhite,
              Styles.paddingHorizontal8,
              // Styles.paddingVertical4
              Styles.Height32,
            ]}
          >
            <TextInput
              style={[
                Styles.fontSize12,
                Styles.lineHeight16,
                props.type == 1 ? Styles.poppinsSemiBold : Styles.poppinsRegular,
                props.type == 1 ? Styles.colorBlack : Styles.colorLightGrey,
                // Styles.Height32,
                { padding: 0 },
              ]}
              value={String(inputValue)}
              placeholder="0"
              keyboardType="numeric"
              onChangeText={_handleOnChangeText}
              onFocus={() => _onFocusAnimation('value')}
              onBlur={_onBlurAnimation}
              cursorColor={COLORS.PRIMARY_COLOR}
              maxLength={10}
            />
            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.poppinsMedium,
                Styles.colorBlack,
                { marginLeft: 4 },
              ]}
            >
              {props.valueType == 'year' ? (props.values <= 1 ? 'year' : 'years') : '%'}
            </Text>
          </View>
        </View>
      ) : (
        <View
          style={[
            Styles.alignSelfCenter,
            Styles.Height48,
            Styles.borderBottomWidth1,
            Styles.borderBottomColorLightPink,
            Styles.center,
            Styles.paddingHorizontal8,
            Styles.marginBottom24,
            Styles.rowCenter,
          ]}
        >
          <Text
            style={[
              Styles.interMedium,
              Styles.fontSize20,
              Styles.lineHeight22,
              Styles.colorPureBlack,
            ]}
          >
            ₹
          </Text>
          <TextInput
            style={[
              Styles.poppinsMedium,
              Styles.fontSize20,
              Styles.lineHeight22,
              Styles.colorPureBlack,
            ]}
            id="value"
            value={_formatToRupees(inputValue)}
            placeholder={'0'}
            returnKeyType="done"
            editable={true}
            autoCorrect={false}
            spellCheck={false}
            allowFontScaling={false}
            secureTextEntry={false}
            keyboardType="number-pad"
            onFocus={() => _onFocusAnimation('value')}
            onBlur={_onBlurAnimation}
            maxLength={20}
            onChangeText={_handleOnChangeText}
            placeholderTextColor={COLORS.LIGHT_GREY}
            selectionColor={COLORS.LIGHT_GREY}
            cursorColor={COLORS.PRIMARY_COLOR}
          />
        </View>
      )}

      <View style={[Styles.alignSelfCenter]}>
        <MultiSlider
          min={props.min}
          max={props.max}
          values={props.values}
          sliderLength={props.sliderLength}
          allowOverlap={true}
          isMarkersSeparated={false}
          trackStyle={[Styles.borderRadius4, Styles.Height4]}
          selectedStyle={[
            props.type == 4 ? Styles.backgroundColorLavender : Styles.backgroundPrimaryColor,
          ]}
          unselectedStyle={[Styles.backgroundColorMagnolia]}
          step={props.step}
          markerOffsetY={scaleWidth(9)}
          containerStyle={[Styles.Height33]}
          markerContainerStyle={[Styles.Height32]}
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
            {props.type === 4
              ? _formatAmount(props.min)
              : `${props.min} ${
                  props.valueType === 'year' ? (props.min === 1 ? 'yr' : 'yrs') : '%'
                }`}
          </Text>
          <Text
            style={[
              Styles.fontSize10,
              Styles.lineHeight12,
              Styles.poppinsRegular,
              Styles.colorBlack,
            ]}
          >
            {props.type === 4
              ? _formatAmount(props.max)
              : `${props.max} ${
                  props.valueType === 'year' ? (props.max === 1 ? 'yr' : 'yrs') : '%'
                }`}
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
