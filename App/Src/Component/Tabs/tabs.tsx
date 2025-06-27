import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { Styles } from '../../../Theme';

type CustomTabProp = {
  //   type: number;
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
  return (
    <View>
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
          const isLastItem = index === data.length - 1;
          return (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.8}
              onPress={() => handleTabPress(item.id, index)}
              disabled={props.isDisable}
              style={[
                isSelected ? Styles.backgroundColorLavender : Styles.backgroundColorWhite,
                !isLastItem && Styles.marginRight8,
                Styles.paddingVertical6,
                Styles.paddingHorizontal12,
                Styles.borderRadius82,
              ]}
            >
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize12,
                  Styles.lineHeight14,
                  isSelected ? Styles.colorWhite : Styles.colorBlack,
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

export default Tabs;
