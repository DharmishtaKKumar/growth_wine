import { View, Text, FlatList, TouchableOpacity, ViewStyle } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { Styles } from '../../../Theme';

type CustomTabProp = {
  type: number;
  data: any[];
  selectedId: number;
  isDisable?: boolean;
  onSelect: (id: number) => void;
};

const Tabs: React.FC<CustomTabProp> = (props: CustomTabProp) => {
  const flatListRef = useRef<FlatList>(null);
  const [data, setData] = useState<any>(props.data);
  const [selectedId, setSelectedId] = useState<number>(1);

  useEffect(() => {
    setSelectedId(props.selectedId);
  }, [props.selectedId]);

  useEffect(() => {
    setData(props.data);
  }, [props.data]);

  useEffect(() => {
    const index = data?.findIndex((item: any) => item?.id === selectedId);
    if (index >= 0) {
      flatListRef?.current?.scrollToIndex({
        index,
        animated: true,
        viewPosition: 0.1,
      });
    }
  }, [selectedId]);

  const handleTabPress = (itemId: number, index: number) => {
    if (selectedId !== itemId) {
      setSelectedId(itemId);
      props.onSelect(itemId);
      flatListRef.current?.scrollToIndex({
        index,
        animated: true,
        viewPosition: 0.1,
      });
    }
  };

  const getTabStyles = (itemId: number, index: number) => {
    const isSelected = selectedId === itemId;
    const isFirstItem = index === 0;
    const isLastItem = index === data.length - 1;

    let mainContainer: ViewStyle[] = [];

    switch (props.type) {
      case 2:
        mainContainer = [Styles.borderBottomWidth1, Styles.borderBottomColorDarkPurple];
        return {
          mainContainer,
          container: [
            Styles.paddingTop6,
            !isFirstItem && Styles.paddingHorizontal8,
            !isLastItem && Styles.marginRight8,
          ],
          text: [
            isSelected ? Styles.poppinsSemiBold : Styles.poppinsRegular,
            Styles.fontSize12,
            Styles.lineHeight24,
            Styles.colorWhite,
          ],
        };
      case 3:
        mainContainer = [
          Styles.borderBottomWidth1,
          Styles.borderBottomColorLightPurple,
          Styles.paddingHorizontal16,
        ];
        return {
          mainContainer,
          container: [
            Styles.paddingTop6,
            isFirstItem
              ? Styles.marginRight8
              : isLastItem
              ? Styles.marginLeft8
              : Styles.marginHorizontal6,
          ],
          text: [
            isSelected ? Styles.poppinsSemiBold : Styles.poppinsRegular,
            Styles.fontSize12,
            Styles.lineHeight24,
            Styles.colorBlack,
          ],
        };
      case 4:
        mainContainer = [Styles.borderBottomWidth1, Styles.borderBottomColorDarkPurple];
        return {
          mainContainer,
          container: [
            Styles.paddingVertical6,
            Styles.paddingHorizontal8,
            !isLastItem && Styles.marginRight8,
          ],
          text: [
            isSelected ? Styles.poppinsSemiBold : Styles.poppinsRegular,
            Styles.fontSize12,
            Styles.lineHeight24,
            Styles.colorBlack,
          ],
        };
      case 5:
        mainContainer = [
          Styles.backgroundColorWhite,
          Styles.flexOne,
          Styles.Width330,
          Styles.center,
          Styles.padding4,
          Styles.alignSelfCenter,
          Styles.borderRadius8,
          Styles.borderWidth1,
          Styles.borderColorLightishGrey,
        ];
        return {
          mainContainer,
          container: [
            Styles.flexOne,
            isSelected ? Styles.backgroundColorLavender : Styles.backgroundColorWhite,
            Styles.Height24,
            Styles.Width156,
            Styles.center,
            !isLastItem && Styles.marginRight8,
            Styles.borderRadius4,
          ],
          text: [
            Styles.poppinsRegular,
            Styles.fontSize12,
            Styles.lineHeight16,
            isSelected ? Styles.colorWhite : Styles.colorBlack,
          ],
        };
      case 6:
        return {
          mainContainer,
          container: [
            Styles.paddingVertical6,
            Styles.paddingHorizontal8,
            !isLastItem && Styles.marginRight8,
          ],
          text: [
            isSelected ? Styles.poppinsSemiBold : Styles.poppinsRegular,
            Styles.fontSize12,
            Styles.lineHeight24,
            Styles.colorBlack,
          ],
        };
      case 1:
      default:
        mainContainer = [];
        return {
          mainContainer,
          container: [
            isSelected ? Styles.backgroundColorLavender : Styles.backgroundColorPinkishGrey,
            !isLastItem && Styles.marginRight8,
            Styles.paddingVertical6,
            Styles.paddingHorizontal12,
            Styles.borderRadius82,
          ],
          text: [
            Styles.poppinsMedium,
            Styles.fontSize12,
            Styles.lineHeight14,
            isSelected ? Styles.colorWhite : Styles.colorBlack,
          ],
        };
    }
  };
  const firstTabStyles = getTabStyles(data?.[0]?.id, 0);
  return (
    <View style={firstTabStyles.mainContainer}>
      <FlatList
        data={data ?? []}
        ref={flatListRef}
        bounces={false}
        horizontal
        overScrollMode="never"
        keyboardShouldPersistTaps="always"
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `key-${index}`}
        onScrollToIndexFailed={({ index }) => {
          setTimeout(() => {
            flatListRef.current?.scrollToIndex({
              index,
              animated: true,
              viewPosition: 0.1,
            });
          }, 100);
        }}
        contentContainerStyle={[]}
        renderItem={({ item, index }) => {
          const isSelected = selectedId === item.id;
          const { container, text } = getTabStyles(item.id, index);
          return (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.8}
              onPress={() => handleTabPress(item.id, index)}
              disabled={props.isDisable}
              style={container}
            >
              <View>
                <Text style={text}>{item.name}</Text>
                {(props.type == 2 || props.type == 3 || props.type == 4 || props.type == 6) &&
                  isSelected && (
                    <View
                      style={[
                        Styles.Height3,
                        Styles.backgroundColorLavender,
                        Styles.borderTopLeftRadius2,
                        Styles.borderTopRightRadius2,
                        Styles.marginTop4,
                      ]}
                    />
                  )}
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

export default Tabs;
