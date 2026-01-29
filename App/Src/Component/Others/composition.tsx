import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import Accordion from 'react-native-collapsible/Accordion';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';

// props
type CompositionProps = {
  data: any;
  activeSections: any;
  onPress?: (index: number, isActive: boolean) => void;
};

const Composition: React.FC<CompositionProps> = (props: CompositionProps) => {
  // Function - _handleAccordion
  const _handleAccordion = (index: number, is_active: boolean) => {
    props.onPress?.(index, is_active); // Pass values back to parent
  };

  // Function - render header
  const _renderHeader = (content: any, index: number, is_active: boolean, section: any) => {
    const isLastItem = index === section.length - 1;
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={[Styles.flexOne]}
        onPress={() => _handleAccordion(index, is_active)}
      >
        <View
          style={[
            Styles.rowSpaceCenter,
            !isLastItem && !is_active && Styles.borderBottomWidth1,
            !isLastItem && !is_active && Styles.borderBottomColorPowderPink,
          ]}
        >
          <View
            style={[
              Styles.rowCenter,
              !isLastItem || (isLastItem && is_active)
                ? Styles.marginVertical12
                : Styles.marginTop12,
            ]}
          >
            <View
              style={[
                Styles.Height6,
                Styles.Width12,
                Styles.borderRadius2,
                Styles.marginRight6,
                { backgroundColor: content.color },
              ]}
            />
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.lineHeight16,
                Styles.colorBlack,
                Styles.marginRight2,
              ]}
            >
              {content.label}
            </Text>
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize14,
                Styles.lineHeight16,
                Styles.colorBlack,
              ]}
            >
              ({content?.value}%)
            </Text>
          </View>
          <Icon
            name="down-arrow"
            size={scaleWidth(16)}
            color={COLORS.PURE_BLACK}
            style={is_active ? Styles.transForm180 : null}
          />
        </View>
      </TouchableOpacity>
    );
  };

  // Function - render content
  const _renderContent = (content: any, index: number, is_active: boolean, sections: any) => {
    const isLastItem = index === sections.length - 1;
    return (
      <View
        style={[
          !isLastItem && is_active && Styles.borderBottomWidth1,
          !isLastItem && is_active && Styles.borderBottomColorPowderPink,
        ]}
      >
        <FlatList
          data={content.funds}
          bounces={false}
          overScrollMode={'never'}
          keyboardShouldPersistTaps="always"
          showsVerticalScrollIndicator={false}
          style={[Styles.flexGrowOne]}
          keyExtractor={(item, i) => `key-${i}`}
          renderItem={({ item }) => {
            return (
              <View
                style={[
                  Styles.rowSpaceCenter,
                  Styles.paddingHorizontal8,
                  Styles.paddingVertical12,
                  Styles.backgroundColorPowderPink,
                  !isLastItem && Styles.marginBottom12,
                  Styles.borderRadius8,
                ]}
              >
                <View style={[Styles.rowCenter]}>
                  <Image
                    source={{ uri: item?.image ? item?.image : item?.fund_image }}
                    style={[
                      Styles.Height32,
                      Styles.Width32,
                      Styles.borderRadius48,
                      Styles.marginRight8,
                    ]}
                  />
                  <Text
                    style={[
                      Styles.poppinsRegular,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.colorBlack,
                      Styles.Width188,
                    ]}
                  >
                    {item?.name}
                  </Text>
                </View>
                <Text
                  style={[
                    Styles.poppinsMedium,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorBlack,
                  ]}
                >
                  {item?.amount ? item?.amount : `${item?.fund_allocation}%`}
                </Text>
              </View>
            );
          }}
        />
      </View>
    );
  };
  return (
    <View>
      <View
        style={[
          Styles.Height32,
          Styles.row,
          Styles.borderRadius16,
          Styles.overFlow,
          Styles.borderWidth2,
          Styles.borderColorLightPink,
          Styles.marginVertical8,
        ]}
      >
        {props.data?.map((item: any, index: number) => {
          return (
            <View
              style={[Styles.Height32, { width: `${item?.value}%`, backgroundColor: item?.color }]}
              key={index}
            />
          );
        })}
      </View>
      {props?.data && (
        <Accordion
          activeSections={props.activeSections}
          sections={props.data}
          initialNumToRender={10}
          touchableProps={{ activeOpacity: 0.8 }}
          renderHeader={_renderHeader}
          renderContent={_renderContent}
        />
      )}
    </View>
  );
};

export default Composition;
