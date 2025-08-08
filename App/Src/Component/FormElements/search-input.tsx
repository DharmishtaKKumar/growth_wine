import React, { useEffect, useRef, useState } from 'react';
import { View, TextInputProps } from 'react-native';
import Autocomplete from 'react-native-autocomplete-input';
import { COLORS, Styles } from '../../../Theme';
import { TextInput } from 'react-native';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import { TouchableOpacity } from 'react-native';

// search input props data object
type SearchInputProp = {
  type: number;
  editable: boolean;
  autoFocus: boolean;
  onPressItem: (value: string) => void;
};

const SearchInput: React.FC<SearchInputProp> = (props: SearchInputProp) => {
  // useRef variable
  const searchRef = useRef<any>('');

  // useState variables
  // const [query, setQuery] = useState<string>('');
  const [type, setType] = useState<number | null>(null);
  const [focused, setFocused] = useState(false);
  // const [sortStatus, setSortStatus] = useState(props.sortFilterStatus);

  // useEffect(() => {
  //   setSortStatus(props.sortFilterStatus);
  // }, [props.sortFilterStatus]);

  useEffect(() => {
    setType(props.type);
  }, [props.type]);

  // Function - clearing textInput
  const _handleClearInput = () => {
    searchRef.current = '';
    // setQuery('');
    props.onPressItem('');
  };

  // Function - handle keyboard onFocus
  const onFocus = () => {
    setFocused(true);
  };

  // Function - handle keyboard onBlur
  const onBlur = () => {
    setFocused(false);
  };

  // Function - handle text change
  const _handleText = (value: string) => {
    // console.log('value ::=>', value);
    searchRef.current = value;
    // setQuery(value);
    props.onPressItem(value);
  };

  const RenderTextInput = React.useCallback(
    (props: TextInputProps) => (
      <View style={[Styles.rowCenter, Styles.Height40, Styles.flexOne]}>
        <Icon
          name={'search'}
          size={scaleWidth(16)}
          color={COLORS.CYAN_BLUE}
          style={[Styles.marginRight4]}
        />

        <View style={[Styles.rowSpaceCenter, Styles.flexOne]}>
          <TextInput
            value={searchRef.current}
            placeholder={'Search'}
            style={[
              Styles.flexOne,
              Styles.Height40,
              Styles.poppinsRegular,
              Styles.fontSize14,
              Styles.lineHeight16,
              Styles.colorBlack,
              Styles.paddingVertical10,
              Styles.marginTop2,
            ]}
            ref={searchRef}
            placeholderTextColor={type == 1 ? COLORS.TEXT_GREY : COLORS.AMERCIAN_SILVER}
            selectionColor={COLORS.LAVENDER}
            returnKeyType="done"
            cursorColor={COLORS.LAVENDER}
            autoFocus={props.autoFocus}
            onFocus={() => onFocus()}
            onBlur={() => onBlur()}
            onChangeText={(val) => {
              _handleText(val);
            }}
          />
          <View>
            {searchRef.current?.length > 0 && (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  _handleClearInput();
                }}
              >
                <Icon name={'close'} size={scaleWidth(15)} color={COLORS.PURE_BLACK} />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    ),
    [],
  );

  return (
    <View style={[Styles.flexOne]}>
      <Autocomplete
        data={[]}
        hideResults={true}
        value={searchRef.current}
        autoFocus={props.autoFocus}
        editable={props.editable}
        style={[Styles.Height40]}
        selectionColor={COLORS.GREY}
        inputContainerStyle={[
          Styles.rowSpaceCenter,
          Styles.Height40,
          Styles.paddingVertical10,
          Styles.paddingHorizontal12,
          Styles.borderWidth1,
          Styles.borderRadius8,
          focused ? Styles.borderColorPrimary : Styles.borderColorLightishGrey,
        ]}
        listContainerStyle={[Styles.center]}
        onChangeText={(val) => console.log('this is ::=>', val)}
        renderTextInput={RenderTextInput}
      />
    </View>
  );
};

export default SearchInput;
