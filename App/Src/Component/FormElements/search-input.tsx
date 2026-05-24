/* File : search-input.tsx
 * Description : search input component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
import { View, TextInputProps, TouchableOpacity, Platform } from 'react-native';
import Autocomplete from 'react-native-autocomplete-input';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { TextInput } from 'react-native';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';

// search input props data object
type SearchInputProp = {
  type: number;
  editable: boolean;
  autoFocus: boolean;
  onPressItem: (value: string) => void;
  onSort: () => void;
};

const SearchInput: React.FC<SearchInputProp> = (props: SearchInputProp) => {
  // useRef variable
  const searchRef = useRef<any>('');

  // useState variables
  const [query, setQuery] = useState<string>('');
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
    setQuery('');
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
    // searchRef.current = value;
    setQuery(value);
    props.onPressItem(value);
  };
  const RenderTextInput = React.useCallback(
    (inputProps: TextInputProps) => (
      <View style={[Styles.rowCenter, Styles.flexOne]}>
        {/* Search icon */}
        <Icon
          name={'search'}
          size={scaleWidth(14)}
          color={COLORS.CYAN_BLUE}
          style={[Styles.marginRight4, type == 3 && Styles.padding4]}
        />

        {/* Text input */}
        <TextInput
          value={query}
          placeholder={type == 3 ? 'Search funds' : 'Search'}
          style={[
            Styles.flexOne,
            Styles.Height40,
            Styles.poppinsRegular,
            Styles.fontSize14,
            Platform.OS == 'android' && Styles.lineHeight16,
            Styles.colorBlack,
            Styles.paddingVertical10,
          ]}
          ref={searchRef}
          placeholderTextColor={type == 1 ? COLORS.TEXT_GREY : COLORS.AMERCIAN_SILVER}
          selectionColor={COLORS.LAVENDER}
          returnKeyType="done"
          cursorColor={COLORS.LAVENDER}
          autoFocus={inputProps.autoFocus}
          onFocus={onFocus}
          onBlur={onBlur}
          onChangeText={(val) => _handleText(val)}
        />

        {/* Clear icon */}
        {query?.length > 0 && (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={_handleClearInput}
            style={[Styles.marginLeft4]}
          >
            <Icon name={'close'} size={scaleWidth(15)} color={COLORS.PURE_BLACK} />
          </TouchableOpacity>
        )}

        {type == 3 && (
          <TouchableOpacity
            activeOpacity={0.8}
            hitSlop={{ right: 20, left: 0, bottom: 20, top: 20 }}
            style={[Styles.padding4, Styles.marginLeft8]}
            onPress={() => props.onSort()}
          >
            <Icon name="sort" size={scaleWidth(16)} color={COLORS.PURE_BLACK} />
          </TouchableOpacity>
        )}
      </View>
    ),
    [type, query, searchRef.current],
  );

  return (
    <View style={[Styles.flexOne]}>
      <Autocomplete
        data={[]}
        hideResults={true}
        value={query}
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
