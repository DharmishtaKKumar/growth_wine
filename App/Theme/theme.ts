/*
 *   File : theme.tsx
 *   Author URI : https://evoqins.com
 *   Description : common file for styles
 *   Integrations : null
 *   Version : v1.1
 */

import { StyleSheet } from 'react-native';

// manual imports
//import CONSTANTS from './constants';
import COLOUR from './colors';
import { scaleWidth } from '../Helper/responsive';

export default StyleSheet.create({
  activeOpacity: {
    opacity: 0.8,
  },
  opacity05: {
    opacity: 0.5,
  },
  opacity48: {
    opacity: scaleWidth(48),
  },
  flexOne: {
    flex: 1,
  },
  flexTwo: {
    flex: 2,
  },
  flexThree: {
    flex: 3,
  },
  flexGrowOne: {
    flexGrow: 1,
  },
  flexShrink0: {
    flexShrink: 0,
  },
  flexShrink: {
    flexShrink: 1,
  },
  flexShrink2: {
    flexShrink: 4,
  },
  justifyCenter: {
    justifyContent: 'center',
  },
  justifyFlexStart: {
    justifyContent: 'flex-start',
  },
  justifyFlexEnd: {
    justifyContent: 'flex-end',
  },
  alignRightEnd: {
    textAlign: 'right',
  },
  alignItemsCenter: {
    alignItems: 'center',
  },
  spaceAround: {
    justifyContent: 'space-around',
  },
  textAlignRight: {
    textAlign: 'right',
  },
  alignItemsFlexEnd: {
    alignItems: 'flex-end',
  },
  alignItemsFlexStart: {
    alignItems: 'flex-start',
  },
  alignContentStart: {
    alignContent: 'flex-start',
  },
  alignContentCenter: {
    alignContent: 'center',
  },
  textAlignCenter: {
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
  },
  column: {
    flexDirection: 'column',
  },
  columnReverse: {
    flexDirection: 'column-reverse',
  },
  positionAbsolute: {
    position: 'absolute',
  },
  positionAbsoluteFull: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  positionAbsoluteBottom: {
    position: 'absolute',
    bottom: 0,
  },
  spaceBetween: {
    justifyContent: 'space-between',
  },
  overFlow: {
    overflow: 'hidden',
  },
  overFlowVisible: {
    overflow: 'visible',
  },
  alignSelfFlexStart: {
    alignSelf: 'flex-start',
  },
  alignSelfFlexEnd: {
    alignSelf: 'flex-end',
  },
  alignSelfCenter: {
    alignSelf: 'center',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  right: {
    right: 0,
  },
  left16: {
    left: scaleWidth(16),
  },
  right16: {
    right: scaleWidth(16),
  },
  bottom0: {
    bottom: scaleWidth(0),
  },
  textAlign: {
    textAlign: 'center',
  },
  textAlignLeft: {
    textAlign: 'left',
  },
  underLine: {
    textDecorationLine: 'underline',
  },
  lineThrough: {
    textDecorationLine: 'line-through',
  },
  textUppercase: {
    textTransform: 'uppercase',
  },
  activeZindex: {
    zIndex: 1,
  },
  zeroZindex: {
    zIndex: 0,
  },
  zeroZindex1: {
    zIndex: 1,
  },
  opacityDisable: {
    opacity: 0.4,
  },
  flexWrap: {
    flexWrap: 'wrap',
  },
  disabled: {
    opacity: 0.5,
  },
  position: {
    position: 'absolute',
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowSpace: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rowSpaceCenter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  hitSlop5: {
    top: scaleWidth(5),
    bottom: scaleWidth(5),
    left: scaleWidth(5),
    right: scaleWidth(5),
  },
  hitSlopVertical5: {
    top: scaleWidth(5),
    bottom: scaleWidth(5),
    left: 0,
    right: 0,
  },

  // letter spacing
  letterSpacingNormal: {
    letterSpacing: 1,
  },
  letterSpacingHalf: {
    letterSpacing: 0.5,
  },
  letterSpacing: {
    letterSpacing: 0.2,
  },
  letterSpacing3: {
    letterSpacing: 0.3,
  },

  //Font
  poppinsRegular: {
    fontFamily: 'Poppins-Regular',
  },
  poppinsMedium: {
    fontFamily: 'Poppins-Medium',
  },
  poppinsSemiBold: {
    fontFamily: 'Poppins-SemiBold',
  },
  poppinsBold: {
    fontFamily: 'Poppins-Bold',
  },
  interRegular: {
    fontFamily: 'Inter-Regular',
  },
  interMedium: {
    fontFamily: 'Inter-Medium',
  },
  interSemiBold: {
    fontFamily: 'Inter-SemiBold',
  },
  interBold: {
    fontFamily: 'Inter-Bold',
  },

  //font size
  fontSize8: {
    fontSize: scaleWidth(8),
  },
  fontSize9: {
    fontSize: scaleWidth(9),
  },
  fontSize10: {
    fontSize: scaleWidth(10),
  },
  fontSize12: {
    fontSize: scaleWidth(12),
  },
  fontSize14: {
    fontSize: scaleWidth(14),
  },
  fontSize16: {
    fontSize: scaleWidth(16),
  },
  fontSize18: {
    fontSize: scaleWidth(18),
  },
  fontSize20: {
    fontSize: scaleWidth(20),
  },
  fontSize22: {
    fontSize: scaleWidth(22),
  },
  fontSize24: {
    fontSize: scaleWidth(24),
  },
  fontSize28: {
    fontSize: scaleWidth(28),
  },
  fontSize32: {
    fontSize: scaleWidth(32),
  },
  fontSize40: {
    fontSize: scaleWidth(40),
  },

  //line height
  lineHeight10: {
    lineHeight: scaleWidth(10),
  },
  lineHeight12: {
    lineHeight: scaleWidth(12),
  },
  lineHeight13: {
    lineHeight: scaleWidth(13),
  },
  lineHeight14: {
    lineHeight: scaleWidth(14),
  },
  lineHeight16: {
    lineHeight: scaleWidth(16),
  },
  lineHeight18: {
    lineHeight: scaleWidth(18),
  },
  lineHeight20: {
    lineHeight: scaleWidth(20),
  },
  lineHeight22: {
    lineHeight: scaleWidth(22),
  },
  lineHeight24: {
    lineHeight: scaleWidth(24),
  },
  lineHeight26: {
    lineHeight: scaleWidth(26),
  },
  lineHeight30: {
    lineHeight: scaleWidth(30),
  },
  lineHeight34: {
    lineHeight: scaleWidth(34),
  },
  lineHeight40: {
    lineHeight: scaleWidth(40),
  },
  lineHeight56: {
    lineHeight: scaleWidth(56),
  },
  lineHeight28: {
    lineHeight: scaleWidth(28),
  },

  //complete margin
  margin1: {
    margin: scaleWidth(1),
  },
  margin6: {
    margin: scaleWidth(6),
  },
  margin8: {
    margin: scaleWidth(8),
  },
  margin16: {
    margin: scaleWidth(16),
  },
  margin20: {
    margin: scaleWidth(20),
  },

  //margin top
  marginTopMinus3: {
    marginTop: scaleWidth(-3),
  },
  marginTopMinus15: {
    marginTop: scaleWidth(-15),
  },
  marginTopMinus16: {
    marginTop: scaleWidth(-16),
  },
  marginTopMinus60: {
    marginTop: scaleWidth(-60),
  },
  marginTopMinus260: {
    marginTop: scaleWidth(-260),
  },
  marginTopMinus6: {
    marginTop: scaleWidth(-6),
  },
  marginTopMinus8: {
    marginTop: scaleWidth(-8),
  },
  marginTopMinus23: {
    marginTop: scaleWidth(-23),
  },
  marginTopMinus24: {
    marginTop: scaleWidth(-24),
  },
  marginTopMinus40: {
    marginTop: scaleWidth(-40),
  },

  marginTop2: {
    marginTop: scaleWidth(2),
  },
  marginTop4: {
    marginTop: scaleWidth(4),
  },
  marginTop6: {
    marginTop: scaleWidth(6),
  },
  marginTop8: {
    marginTop: scaleWidth(8),
  },
  marginTop10: {
    marginTop: scaleWidth(10),
  },
  marginTop12: {
    marginTop: scaleWidth(12),
  },
  marginTop16: {
    marginTop: scaleWidth(16),
  },
  marginTop18: {
    marginTop: scaleWidth(18),
  },
  marginTop60: {
    marginTop: scaleWidth(60),
  },
  marginTop68: {
    marginTop: scaleWidth(68),
  },
  marginTop20: {
    marginTop: scaleWidth(20),
  },
  marginTop24: {
    marginTop: scaleWidth(24),
  },
  marginTop26: {
    marginTop: scaleWidth(26),
  },
  marginTop30: {
    marginTop: scaleWidth(30),
  },
  marginTop32: {
    marginTop: scaleWidth(32),
  },
  marginTop36: {
    marginTop: scaleWidth(36),
  },
  marginTop44: {
    marginTop: scaleWidth(44),
  },
  marginTop48: {
    marginTop: scaleWidth(48),
  },
  marginTop54: {
    marginTop: scaleWidth(54),
  },
  marginTop105: {
    marginTop: scaleWidth(105),
  },

  //margin bottom
  marginBottomMinus16: {
    marginBottom: scaleWidth(-16),
  },
  marginBottomMinus29: {
    marginBottom: scaleWidth(-29),
  },
  marginBottomMinus40: {
    marginBottom: scaleWidth(-40),
  },
  marginBottomMinus60: {
    marginBottom: scaleWidth(-60),
  },
  marginBottom4: {
    marginBottom: scaleWidth(4),
  },
  marginBottom6: {
    marginBottom: scaleWidth(6),
  },
  marginBottom8: {
    marginBottom: scaleWidth(8),
  },
  marginBottom10: {
    marginBottom: scaleWidth(10),
  },
  marginBottom12: {
    marginBottom: scaleWidth(12),
  },
  marginBottom14: {
    marginBottom: scaleWidth(14),
  },
  marginBottom16: {
    marginBottom: scaleWidth(16),
  },
  marginBottom18: {
    marginBottom: scaleWidth(18),
  },
  marginBottom20: {
    marginBottom: scaleWidth(20),
  },
  marginBottom24: {
    marginBottom: scaleWidth(24),
  },
  marginBottom42: {
    marginBottom: scaleWidth(42),
  },
  marginBottom70: {
    marginBottom: scaleWidth(70),
  },
  marginBottom74: {
    marginBottom: scaleWidth(74),
  },
  marginBottom220: {
    marginBottom: scaleWidth(220),
  },

  //margin right
  marginRightMinus6: {
    marginRight: scaleWidth(-6),
  },
  marginBottom32: {
    marginBottom: scaleWidth(32),
  },
  marginBottom34: {
    marginBottom: scaleWidth(34),
  },
  marginBottom36: {
    marginBottom: scaleWidth(36),
  },

  //margin right
  marginRightMinus5: {
    marginRight: scaleWidth(-5),
  },
  marginRight2: {
    marginRight: scaleWidth(2),
  },
  marginRight4: {
    marginRight: scaleWidth(4),
  },
  marginRight6: {
    marginRight: scaleWidth(6),
  },
  marginRight8: {
    marginRight: scaleWidth(8),
  },
  marginRight12: {
    marginRight: scaleWidth(12),
  },
  marginRight14: {
    marginRight: scaleWidth(14),
  },
  marginRight16: {
    marginRight: scaleWidth(16),
  },
  marginRight18: {
    marginRight: scaleWidth(18),
  },
  marginRight24: {
    marginRight: scaleWidth(24),
  },
  marginRight29: {
    marginRight: scaleWidth(29),
  },
  marginRight60: {
    marginRight: scaleWidth(60),
  },
  marginRight70: {
    marginRight: scaleWidth(70),
  },
  marginRight80: {
    marginRight: scaleWidth(80),
  },
  marginRight180: {
    marginRight: scaleWidth(110),
  },
  marginRight82: {
    marginRight: scaleWidth(82),
  },
  marginRight10: {
    marginRight: scaleWidth(10),
  },

  //margin left
  marginLeft2: {
    marginLeft: scaleWidth(2),
  },
  marginLeft4: {
    marginLeft: scaleWidth(4),
  },
  marginLeft8: {
    marginLeft: scaleWidth(8),
  },
  marginLeft10: {
    marginLeft: scaleWidth(10),
  },
  marginLeft12: {
    marginLeft: scaleWidth(12),
  },
  marginLeft14: {
    marginLeft: scaleWidth(14),
  },
  marginLeft16: {
    marginLeft: scaleWidth(16),
  },
  marginLeft20: {
    marginLeft: scaleWidth(20),
  },
  marginLeft24: {
    marginLeft: scaleWidth(24),
  },
  marginLeft60: {
    marginLeft: scaleWidth(60),
  },

  //padding vertical
  paddingVertical1: {
    paddingVertical: scaleWidth(1),
  },
  paddingVertical2: {
    paddingVertical: scaleWidth(2),
  },
  paddingVertical4: {
    paddingVertical: scaleWidth(4),
  },
  paddingVertical6: {
    paddingVertical: scaleWidth(6),
  },
  paddingVertical8: {
    paddingVertical: scaleWidth(8),
  },
  paddingVertical10: {
    paddingVertical: scaleWidth(8),
  },
  paddingVertical12: {
    paddingVertical: scaleWidth(12),
  },
  paddingVertical16: {
    paddingVertical: scaleWidth(16),
  },
  paddingVertical18: {
    paddingVertical: scaleWidth(18),
  },
  paddingVertical20: {
    paddingVertical: scaleWidth(20),
  },
  paddingVertical24: {
    paddingVertical: scaleWidth(24),
  },

  // margin vertical
  marginVertical4: {
    marginVertical: scaleWidth(4),
  },
  marginVertical2: {
    marginVertical: scaleWidth(2),
  },
  marginVertical6: {
    marginVertical: scaleWidth(6),
  },
  marginVertical8: {
    marginVertical: scaleWidth(8),
  },
  marginVertical12: {
    marginVertical: scaleWidth(12),
  },
  marginVertical16: {
    marginVertical: scaleWidth(16),
  },
  marginVertical24: {
    marginVertical: scaleWidth(24),
  },

  // margin horizontal
  marginHorizontalMinus16: {
    marginHorizontal: scaleWidth(-16),
  },
  marginHorizontal4: {
    marginHorizontal: scaleWidth(4),
  },
  marginHorizontal6: {
    marginHorizontal: scaleWidth(6),
  },
  marginHorizontal8: {
    marginHorizontal: scaleWidth(8),
  },
  marginHorizontal12: {
    marginHorizontal: scaleWidth(12),
  },

  marginHorizontal16: {
    marginHorizontal: scaleWidth(16),
  },
  marginHorizontal60: {
    marginHorizontal: scaleWidth(60),
  },

  // padding
  padding1: {
    padding: scaleWidth(1),
  },
  padding2: {
    padding: scaleWidth(2),
  },
  padding4: {
    padding: 4,
  },
  padding6: {
    padding: scaleWidth(6),
  },
  padding8: {
    padding: scaleWidth(8),
  },
  padding10: {
    padding: scaleWidth(10),
  },
  padding12: {
    padding: scaleWidth(12),
  },
  padding16: {
    padding: scaleWidth(16),
  },
  padding24: {
    padding: scaleWidth(24),
  },

  //padding vertical

  //padding top
  paddingTop2: {
    paddingTop: scaleWidth(2),
  },
  paddingTop4: {
    paddingTop: scaleWidth(4),
  },
  paddingTop6: {
    paddingTop: scaleWidth(6),
  },
  paddingTop8: {
    paddingTop: scaleWidth(8),
  },
  paddingTop10: {
    paddingTop: scaleWidth(10),
  },
  paddingTop12: {
    paddingTop: scaleWidth(12),
  },
  paddingTop14: {
    paddingTop: scaleWidth(14),
  },
  paddingTop16: {
    paddingTop: scaleWidth(16),
  },
  paddingTop20: {
    paddingTop: scaleWidth(20),
  },
  paddingTop22: {
    paddingTop: scaleWidth(22),
  },
  paddingTop24: {
    paddingTop: scaleWidth(24),
  },
  paddingTop28: {
    paddingTop: scaleWidth(28),
  },
  paddingTop32: {
    paddingTop: scaleWidth(32),
  },
  paddingTop36: {
    paddingTop: scaleWidth(36),
  },
  paddingTop46: {
    paddingTop: scaleWidth(46),
  },
  paddingTop48: {
    paddingTop: scaleWidth(48),
  },
  paddingTop72: {
    paddingTop: scaleWidth(72),
  },

  //padding right
  paddingRight4: {
    paddingRight: scaleWidth(4),
  },
  paddingRight8: {
    paddingRight: scaleWidth(8),
  },
  paddingRight10: {
    paddingRight: scaleWidth(10),
  },
  paddingRight16: {
    paddingRight: scaleWidth(16),
  },
  paddingRight12: {
    paddingRight: scaleWidth(12),
  },

  // padding horizontal
  paddingHorizontal6: {
    paddingHorizontal: scaleWidth(6),
  },
  paddingHorizontal2: {
    paddingHorizontal: scaleWidth(2),
  },
  // padding left
  paddingLeft4: {
    paddingLeft: scaleWidth(4),
  },
  paddingLeft8: {
    paddingLeft: scaleWidth(8),
  },
  paddingLeft10: {
    paddingLeft: scaleWidth(10),
  },
  paddingLeft12: {
    paddingLeft: scaleWidth(12),
  },
  paddingLeft16: {
    paddingLeft: scaleWidth(16),
  },

  //padding horizontal
  paddingHorizontalMinus16: {
    paddingHorizontal: scaleWidth(-16),
  },
  paddingHorizontal4: {
    paddingHorizontal: scaleWidth(4),
  },
  paddingHorizontal8: {
    paddingHorizontal: scaleWidth(8),
  },
  paddingHorizontal10: {
    paddingHorizontal: scaleWidth(10),
  },
  paddingHorizontal12: {
    paddingHorizontal: scaleWidth(12),
  },
  paddingHorizontal14: {
    paddingHorizontal: scaleWidth(14),
  },
  paddingHorizontal16: {
    paddingHorizontal: scaleWidth(16),
  },
  paddingHorizontal28: {
    paddingHorizontal: scaleWidth(28),
  },
  paddingHorizontal40: {
    paddingHorizontal: scaleWidth(40),
  },
  paddingHorizontal50: {
    paddingHorizontal: scaleWidth(50),
  },
  paddingHorizontal90: {
    paddingHorizontal: scaleWidth(90),
  },
  paddingHorizontal131: {
    paddingHorizontal: scaleWidth(131),
  },
  paddingHorizontal24: {
    paddingHorizontal: scaleWidth(24),
  },
  paddingHorizontal26: {
    paddingHorizontal: scaleWidth(26),
  },
  paddingHorizontal30: {
    paddingHorizontal: scaleWidth(30),
  },

  // padding bottom
  paddingBottom4: {
    paddingBottom: scaleWidth(4),
  },
  paddingBottom6: {
    paddingBottom: scaleWidth(6),
  },
  paddingBottom8: {
    paddingBottom: scaleWidth(8),
  },
  paddingBottom10: {
    paddingBottom: scaleWidth(10),
  },
  paddingBottom12: {
    paddingBottom: scaleWidth(12),
  },
  paddingBottom14: {
    paddingBottom: scaleWidth(14),
  },
  paddingBottom16: {
    paddingBottom: scaleWidth(16),
  },
  paddingBottom20: {
    paddingBottom: 20,
  },
  paddingBottom24: {
    paddingBottom: scaleWidth(24),
  },
  paddingBottom32: {
    paddingBottom: scaleWidth(32),
  },
  paddingBottom50: {
    paddingBottom: scaleWidth(50),
  },

  // border width
  borderWidth05: {
    borderWidth: 0.5,
  },
  borderWidth65: {
    borderWidth: 0.65,
  },
  borderWidth1: {
    borderWidth: 1,
  },
  borderWidth2: {
    borderWidth: 2,
  },
  borderWidth3: {
    borderWidth: 3,
  },
  borderWidth4: {
    borderWidth: 4,
  },
  // border bottom width
  borderRightWidth1: {
    borderRightWidth: 1,
  },
  borderBottomWidth1: {
    borderBottomWidth: 1,
  },
  borderBottomWidth10: {
    borderBottomWidth: 10,
  },
  borderBottomWidth05: {
    borderBottomWidth: scaleWidth(0.5),
  },
  borderBottomWidth2: {
    borderBottomWidth: 2,
  },

  // border left width
  borderLeftWidth2: {
    borderLeftWidth: scaleWidth(2),
  },

  // border style
  borderStyleDashed: {
    borderStyle: 'dashed',
  },

  //border radius
  borderRadius1: {
    borderRadius: scaleWidth(1),
  },
  borderRadius2: {
    borderRadius: scaleWidth(2),
  },
  borderRadius4: {
    borderRadius: scaleWidth(4),
  },
  borderRadius6: {
    borderRadius: scaleWidth(6),
  },
  borderRadius8: {
    borderRadius: scaleWidth(8),
  },
  borderRadius10: {
    borderRadius: scaleWidth(10),
  },
  borderRadius12: {
    borderRadius: scaleWidth(12),
  },
  borderRadius16: {
    borderRadius: scaleWidth(16),
  },
  borderRadius32: {
    borderRadius: scaleWidth(32),
  },
  borderRadius36: {
    borderRadius: scaleWidth(36),
  },
  borderRadius48: {
    borderRadius: scaleWidth(48),
  },
  borderRadius20: {
    borderRadius: scaleWidth(20),
  },
  borderRadius24: {
    borderRadius: scaleWidth(24),
  },
  borderRadius40: {
    borderRadius: scaleWidth(40),
  },
  borderRadius50: {
    borderRadius: scaleWidth(50),
  },
  borderRadius56: {
    borderRadius: scaleWidth(56),
  },
  borderRadius72: {
    borderRadius: scaleWidth(72),
  },

  borderRadius82: {
    borderRadius: scaleWidth(82),
  },
  borderRadius106: {
    borderRadius: scaleWidth(106),
  },
  borderTopLeftRadius2: {
    borderTopLeftRadius: scaleWidth(2),
  },
  borderTopLeftRadius4: {
    borderTopLeftRadius: scaleWidth(4),
  },
  borderTopLeftRadius8: {
    borderTopLeftRadius: scaleWidth(8),
  },
  borderTopLeftRadius14: {
    borderTopLeftRadius: scaleWidth(14),
  },
  borderTopLeftRadius5: {
    borderTopLeftRadius: scaleWidth(5),
  },
  borderTopLeftRadius12: {
    borderTopLeftRadius: scaleWidth(12),
  },
  borderTopLeftRadius16: {
    borderTopLeftRadius: scaleWidth(16),
  },
  borderTopLeftRadius24: {
    borderTopLeftRadius: scaleWidth(24),
  },
  borderBottomLeftRadius5: {
    borderBottomLeftRadius: scaleWidth(5),
  },
  borderBottomLeftRadius8: {
    borderBottomLeftRadius: scaleWidth(8),
  },
  borderBottomLeftRadius16: {
    borderBottomLeftRadius: scaleWidth(16),
  },
  borderBottomLeftRadius24: {
    borderBottomLeftRadius: scaleWidth(24),
  },
  borderBottomRightRadius5: {
    borderBottomRightRadius: scaleWidth(5),
  },
  borderBottomRightRadius8: {
    borderBottomRightRadius: scaleWidth(8),
  },
  borderBottomRightRadius16: {
    borderBottomRightRadius: scaleWidth(16),
  },
  borderBottomRightRadius24: {
    borderBottomRightRadius: scaleWidth(24),
  },
  borderTopRightRadius24: {
    borderTopRightRadius: scaleWidth(24),
  },
  borderTopRightRadius5: {
    borderTopRightRadius: scaleWidth(5),
  },
  borderTopRightRadius8: {
    borderTopRightRadius: scaleWidth(8),
  },
  borderTopRightRadius12: {
    borderTopRightRadius: scaleWidth(12),
  },
  borderTopRightRadius16: {
    borderTopRightRadius: scaleWidth(16),
  },
  borderTopRightRadius2: {
    borderTopRightRadius: scaleWidth(2),
  },

  // border color
  borderColorPrimary: {
    borderColor: COLOUR.PRIMARY,
  },
  borderColorFundGrey: {
    borderColor: '#DDD9D9',
  },
  borderColorLightGray: {
    borderColor: '#EBEBEB',
  },
  borderColorAmericanSilver: {
    borderColor: COLOUR.AMERCIAN_SILVER,
  },
  borderColorGreen: {
    borderColor: COLOUR.BORDER_GREEN,
  },
  borderColorLightishViolet: {
    borderColor: COLOUR.LIGHTISH_VIOLET,
  },
  borderColorLight: {
    borderColor: COLOUR.LIGHT_BORDER,
  },
  borderColorLightish: {
    borderColor: COLOUR.LIGHTISH_BORDER,
  },
  borderColorLightViolet: {
    borderColor: COLOUR.LIGHTISH_PURPLE_BORDER,
  },
  borderColorSoap: {
    borderColor: COLOUR.SOAP,
  },
  borderColorLightPink: {
    borderColor: '#E6D9FF',
  },
  borderColorLightishGrey: {
    borderColor: '#D1D1D1',
  },
  borderColorGrey: {
    borderColor: COLOUR.GREY,
  },
  borderColorGray: {
    borderColor: COLOUR.GRAY,
  },
  borderColorLightishPurple: {
    borderColor: COLOUR.LIGHTISH_PURPLE,
  },
  borderColorPeriwinkle: {
    borderColor: COLOUR.PERIWINKLE,
  },
  borderColorLightPurple: {
    borderColor: COLOUR.LIGHT_PURPLE,
  },
  borderColorWhite: {
    borderColor: COLOUR.WHITE,
  },
  borderColorGhostWhite: {
    borderColor: COLOUR.GHOST_WHITE,
  },
  borderColorLightGreyish: {
    borderColor: COLOUR.LIGHT_GREYISH,
  },
  borderColorLavender: {
    borderColor: COLOUR.LAVENDER,
  },
  borderColorLightLavender: {
    borderColor: COLOUR.LIGHT_LAVENDER,
  },
  borderBottomColorLightPink: {
    borderBottomColor: COLOUR.LIGHT_PINK,
  },
  borderBottomColorOsloGrey: {
    borderBottomColor: COLOUR.OSLO_GREY,
  },
  borderBottomColorPaleLilac: {
    borderBottomColor: COLOUR.PALE_LILAC,
  },
  borderBottomColorLightPurple: {
    borderBottomColor: COLOUR.LIGHT_PURPLE,
  },
  borderBottomColorDarkPurple: {
    borderBottomColor: '#493A65',
  },
  borderBottomColorPowderPink: {
    borderBottomColor: COLOUR.POWDER_PINK,
  },
  borderBottomColorWhite: {
    borderBottomColor: COLOUR.WHITE,
  },
  borderBottomColorGrey: {
    borderBottomColor: '#C6C6C6',
  },
  borderColorChineseWhite: {
    borderColor: COLOUR.CHINESE_WHITE,
  },
  borderColorErrorRed: {
    borderColor: COLOUR.ERROR_RED,
  },
  borderColorAntiFlashWhite: {
    borderColor: COLOUR.ANTI_FLASH_WHITE,
  },

  // height width
  HeightWidth6: {
    width: scaleWidth(6),
    height: scaleWidth(6),
  },
  HeightWidth16: {
    width: scaleWidth(16),
    height: scaleWidth(16),
  },
  HeightWidth4: {
    width: scaleWidth(4),
    height: scaleWidth(4),
  },
  HeightWidth7: {
    height: scaleWidth(7),
    width: scaleWidth(7),
  },
  HeightWidth18: {
    width: scaleWidth(18),
    height: scaleWidth(18),
  },
  HeightWidth20: {
    width: scaleWidth(20),
    height: scaleWidth(20),
  },
  HeightWidth60: {
    height: scaleWidth(60),
    width: scaleWidth(60),
  },
  HeightWidth64: {
    height: scaleWidth(64),
    width: scaleWidth(64),
  },
  HeightWidth68: {
    height: scaleWidth(68),
    width: scaleWidth(68),
  },
  HeightWidth22: {
    width: scaleWidth(22),
    height: scaleWidth(22),
  },
  HeightWidth28: {
    width: scaleWidth(28),
    height: scaleWidth(28),
  },
  HeightWidth38: {
    height: scaleWidth(38),
    width: scaleWidth(38),
  },
  HeightWidth40: {
    width: scaleWidth(40),
    height: scaleWidth(40),
  },
  HeightWidth44: {
    width: scaleWidth(44),
    height: scaleWidth(44),
  },
  HeightWidth48: {
    width: scaleWidth(48),
    height: scaleWidth(48),
  },
  HeightWidth56: {
    width: scaleWidth(56),
    height: scaleWidth(56),
  },
  HeightWidth100: {
    height: scaleWidth(100),
    width: scaleWidth(100),
  },

  //width
  FullWidth: {
    width: '100%',
  },
  Width1: {
    width: scaleWidth(1),
  },
  Width2: {
    width: scaleWidth(2),
  },
  Width4: {
    width: scaleWidth(4),
  },
  Width6: {
    width: scaleWidth(6),
  },
  Width8: {
    width: scaleWidth(8),
  },
  Width9: {
    width: scaleWidth(9),
  },
  Width10: {
    width: scaleWidth(10),
  },
  Width12: {
    width: scaleWidth(12),
  },
  Width14: {
    width: scaleWidth(14),
  },
  Width18: {
    width: scaleWidth(18),
  },
  Width16: {
    width: scaleWidth(16),
  },
  Width36: {
    width: scaleWidth(36),
  },
  Width20: {
    width: scaleWidth(20),
  },
  Width24: {
    width: scaleWidth(24),
  },
  Width25: {
    width: scaleWidth(25),
  },
  Width75: {
    width: scaleWidth(75),
  },
  Width112: {
    width: scaleWidth(112),
  },
  Width30: {
    width: scaleWidth(30),
  },
  Width32: {
    width: scaleWidth(32),
  },
  Width34: {
    width: scaleWidth(34),
  },
  Width37: {
    width: scaleWidth(37),
  },
  Width40: {
    width: scaleWidth(40),
  },
  Width46: {
    width: scaleWidth(46),
  },
  Width47: {
    width: scaleWidth(47),
  },
  Width48: {
    width: scaleWidth(48),
  },
  Width55: {
    width: scaleWidth(55),
  },
  Width56: {
    width: scaleWidth(56),
  },
  Width60: {
    width: scaleWidth(60),
  },
  Width65: {
    width: scaleWidth(65),
  },
  Width78: {
    width: scaleWidth(78),
  },
  Width226: {
    width: scaleWidth(226),
  },
  Width220: {
    width: scaleWidth(220),
  },
  Width80: {
    width: scaleWidth(80),
  },
  Width82: {
    width: scaleWidth(82),
  },
  Width90: {
    width: scaleWidth(90),
  },
  Width100: {
    width: scaleWidth(100),
  },
  Width102: {
    width: scaleWidth(102),
  },
  Width110: {
    width: scaleWidth(110),
  },
  Width114: {
    width: scaleWidth(114),
  },
  Width116: {
    width: scaleWidth(116),
  },
  Width120: {
    width: scaleWidth(120),
  },
  Width156: {
    width: scaleWidth(156),
  },
  Width160: {
    width: scaleWidth(160),
  },
  Width181: {
    width: scaleWidth(181),
  },
  Width188: {
    width: scaleWidth(188),
  },
  Width195: {
    width: scaleWidth(195),
  },
  Width200: {
    width: scaleWidth(200),
  },
  Width280: {
    width: scaleWidth(280),
  },
  Width286: {
    width: scaleWidth(286),
  },
  Width172: {
    width: scaleWidth(172),
  },
  Width175: {
    width: scaleWidth(175),
  },
  Width176: {
    width: scaleWidth(176),
  },
  Width133: {
    width: scaleWidth(133),
  },
  Width134: {
    width: scaleWidth(134),
  },
  Width139: {
    width: scaleWidth(139),
  },
  Width142: {
    width: scaleWidth(142),
  },
  Width148: {
    width: scaleWidth(148),
  },
  Width250: {
    width: scaleWidth(250),
  },
  Width254: {
    width: scaleWidth(254),
  },
  Width264: {
    width: scaleWidth(264),
  },
  Width276: {
    width: scaleWidth(276),
  },
  Width294: {
    width: scaleWidth(294),
  },
  Width296: {
    width: scaleWidth(296),
  },
  Width306: {
    width: scaleWidth(306),
  },
  Width320: {
    width: scaleWidth(320),
  },
  Width327: {
    width: scaleWidth(327),
  },
  Width328: {
    width: scaleWidth(320),
  },
  Width329: {
    width: scaleWidth(328),
  },
  Width312: {
    width: scaleWidth(312),
  },
  Width330: {
    width: scaleWidth(330),
  },
  Width340: {
    width: scaleWidth(340),
  },

  //height
  Height4: {
    height: scaleWidth(4),
  },
  Height6: {
    height: scaleWidth(6),
  },
  Height8: {
    height: scaleWidth(8),
  },
  Width352: {
    width: scaleWidth(352),
  },
  Width360: {
    width: scaleWidth(360),
  },

  //height
  FullHeight: {
    height: '100%',
  },
  FullHeight90: {
    height: '90%',
  },
  Height1: {
    height: scaleWidth(1),
  },
  Height2: {
    height: scaleWidth(2),
  },
  Height3: {
    height: scaleWidth(3),
  },
  Height10: {
    height: scaleWidth(10),
  },
  Height12: {
    height: scaleWidth(12),
  },
  Height14: {
    height: scaleWidth(14),
  },
  Height15: {
    height: scaleWidth(15),
  },
  Height16: {
    height: scaleWidth(16),
  },
  Height18: {
    height: scaleWidth(18),
  },
  Height20: {
    height: scaleWidth(20),
  },
  Height22: {
    height: scaleWidth(22),
  },
  Height23: {
    height: scaleWidth(23),
  },
  Height28: {
    height: scaleWidth(28),
  },
  Height29: {
    height: scaleWidth(29),
  },
  Height30: {
    height: scaleWidth(30),
  },
  Height32: {
    height: scaleWidth(32),
  },
  Height120: {
    height: scaleWidth(120),
  },
  Height24: {
    height: scaleWidth(24),
  },
  Height26: {
    height: scaleWidth(26),
  },
  Height33: {
    height: scaleWidth(33),
  },
  Height34: {
    height: scaleWidth(34),
  },
  Height36: {
    height: scaleWidth(36),
  },
  Height40: {
    height: scaleWidth(40),
  },
  Height45: {
    height: scaleWidth(45),
  },
  Height46: {
    height: scaleWidth(46),
  },
  Height48: {
    height: scaleWidth(48),
  },
  Height50: {
    height: scaleWidth(50),
  },
  Height52: {
    height: scaleWidth(52),
  },
  Height55: {
    height: scaleWidth(55),
  },
  Height56: {
    height: scaleWidth(56),
  },
  Height60: {
    height: scaleWidth(60),
  },
  Height74: {
    height: scaleWidth(74),
  },
  Height80: {
    height: scaleWidth(80),
  },
  Height86: {
    height: scaleWidth(86),
  },
  Height89: {
    height: scaleWidth(89),
  },
  Height90: {
    height: scaleWidth(90),
  },
  Height94: {
    height: scaleWidth(94),
  },
  Height112: {
    height: scaleWidth(112),
  },
  Height114: {
    height: scaleWidth(114),
  },
  Height202: {
    height: scaleWidth(202),
  },
  Height116: {
    height: scaleWidth(116),
  },
  Height142: {
    height: scaleWidth(142),
  },
  Height144: {
    height: scaleWidth(144),
  },
  Height128: {
    height: scaleWidth(128),
  },
  Height168: {
    height: scaleWidth(168),
  },
  Height170: {
    height: scaleWidth(170),
  },
  Height172: {
    height: scaleWidth(172),
  },
  Height180: {
    height: scaleWidth(180),
  },
  Height174: {
    height: scaleWidth(174),
  },
  Height178: {
    height: scaleWidth(178),
  },
  Height230: {
    height: scaleWidth(230),
  },
  Height229: {
    height: scaleWidth(229),
  },
  Height254: {
    height: scaleWidth(254),
  },
  Height204: {
    height: scaleWidth(204),
  },
  Height284: {
    height: scaleWidth(284),
  },
  Height288: {
    height: scaleWidth(288),
  },
  Height302: {
    height: scaleWidth(302),
  },
  Height325: {
    height: scaleWidth(325),
  },
  Height336: {
    height: scaleWidth(336),
  },
  Height545: {
    height: scaleWidth(545),
  },

  // max height
  maxHeight70: {
    maxHeight: '70%',
  },
  height80: {
    height: '80%',
  },

  // min height
  minHeight30: {
    minHeight: '30%',
  },
  minHeight40: {
    minHeight: '40%',
  },

  //color
  colorPrimary: {
    color: COLOUR.PRIMARY_COLOR,
  },
  colorProgress: {
    color: COLOUR.PROGRESS,
  },
  colorGray2: {
    color: COLOUR.GRAY2,
  },
  colorQuickSilver: {
    color: COLOUR.QUICK_SILVER,
  },
  colorGreen: {
    color: COLOUR.GREEN,
  },
  colorSmokeGrey: {
    color: COLOUR.SMOKE_GREY,
  },
  colorPlaceHolder: {
    color: '#D1D1D1',
  },
  colorDarkGrey: {
    color: COLOUR.DARK_GREY,
  },
  colorLightPurple: {
    color: COLOUR.LIGHT_PURPLE,
  },
  colorLightLavender: {
    color: COLOUR.LIGHT_LAVENDER,
  },
  colorWhite: {
    color: COLOUR.WHITE,
  },
  colorSilverFoil: {
    color: COLOUR.SILVER_FOIL,
  },
  colorBlack: {
    color: COLOUR.BLACK,
  },
  colorGraniteGray: {
    color: COLOUR.GRANITE_GRAY,
  },
  colorBrown: {
    color: COLOUR.BROWN,
  },
  colorPureBlack: {
    color: COLOUR.PURE_BLACK,
  },
  colorLightGrey: {
    color: COLOUR.LIGHT_GREY,
  },
  colorLavenderBlue: {
    color: COLOUR.LAVENDER_BLUE,
  },
  colorLightishLavender: {
    color: COLOUR.LIGHTISH_LAVENDER,
  },
  colorPersianRed: {
    color: COLOUR.PERSIAN_RED,
  },
  colorVividMalachite: {
    color: COLOUR.VIVID_MALACHITE,
  },
  colorRipeMango: {
    color: COLOUR.RIPE_MANGO,
  },
  colorAlloyOrange: {
    color: COLOUR.ALLOY_ORANGE,
  },
  colorTextGrey: {
    color: COLOUR.TEXT_GREY,
  },
  colorErrorRed: {
    color: COLOUR.ERROR_RED,
  },
  colorSuccessGreen: {
    color: COLOUR.SUCCESS_GREEN,
  },
  colorTransparent: {
    color: 'transparent',
  },
  colorKeyLime: {
    color: COLOUR.KEY_LIME,
  },
  colorOrange: {
    color: COLOUR.ORANGE,
  },
  colorLightBlack: {
    color: '#1D1D1B',
  },
  coloLightLavender: {
    color: COLOUR.LIGHT_LAVENDER_TEXT,
  },
  colorCGred: {
    color: COLOUR.CG_RED,
  },
  colorDarkBlue: {
    color: COLOUR.DARK_BLUE,
  },
  colorDarkGray: {
    color: COLOUR.DARK_GRAY,
  },
  colorGray: {
    color: COLOUR.GRAY,
  },
  colorDavyGray: {
    color: COLOUR.DAVY_GREY,
  },
  colorTextBlack: {
    color: COLOUR.TEXT_BLACK,
  },
  colorLavender: {
    color: COLOUR.LAVENDER,
  },
  colorLightishPink: {
    color: COLOUR.LIGHTISH_PINK,
  },

  //background color
  backgroundPrimaryColor: {
    backgroundColor: COLOUR.PRIMARY_COLOR,
  },
  backgroundColorIvoryBlue: {
    backgroundColor: '#F4F4F4',
  },
  backgroundColorWhite15: {
    backgroundColor: COLOUR.WHITE_OPACITY_15,
  },
  backgroundColoLightishLavendar: {
    backgroundColor: COLOUR.LIGHTISH_LAVENDAR,
  },
  backgroundColorRed: {
    backgroundColor: COLOUR.ERROR_RED,
  },
  backgroundColorSuccessGreen: {
    backgroundColor: COLOUR.SUCCESS_GREEN,
  },
  backgroundColorLightViolet: {
    backgroundColor: COLOUR.LIGHT_VIOLET,
  },
  backgroundColorLiteBlue: {
    backgroundColor: COLOUR.LITE_BLUE,
  },
  backgroundColorLiteGreen: {
    backgroundColor: COLOUR.LITE_GREEN,
  },
  backgroundColorDark: {
    backgroundColor: COLOUR.DARK_BG,
  },
  backgroundColorLightishPink: {
    backgroundColor: COLOUR.LIGHTISH_PINK,
  },
  backgroundColorAntiFlashWhite2: {
    backgroundColor: COLOUR.ANTI_FLASH_WHITE2,
  },
  backgroundColorLightWhite: {
    backgroundColor: COLOUR.LIGHT_WHITE,
  },
  backgroundColorLight: {
    backgroundColor: COLOUR.LIGHT_BG,
  },
  backgroundColorLightishRed: {
    backgroundColor: COLOUR.LIGHTISH_RED,
  },
  backgroundColorWhitishBlue: {
    backgroundColor: COLOUR.WHITISH_BLUE,
  },
  backgroundColorPowderPink: {
    backgroundColor: COLOUR.LIGHTISH_BLUE,
  },
  backgroundDarkPurple: {
    backgroundColor: COLOUR.DARK_PURPLE,
  },
  backgroundLightPurple: {
    backgroundColor: COLOUR.LIGHT_PURPLE1,
  },
  backgroundColorSmokeLavender: {
    backgroundColor: COLOUR.SMOKE_LAVENDER,
  },
  backgroundColorPaleLilac: {
    backgroundColor: COLOUR.PALE_LILAC,
  },
  backgroundLavenderLite: {
    backgroundColor: COLOUR.LAVENDER_LITE,
  },
  backgroundColorSmokeGrey: {
    backgroundColor: COLOUR.SMOKE_GREY,
  },
  backgroundJasmineShade: {
    backgroundColor: COLOUR.JASMINE_SHADE,
  },
  backgroundColorWhite: {
    backgroundColor: COLOUR.WHITE,
  },
  backgroundColorBlueBerry: {
    backgroundColor: COLOUR.BLUE_BERRY,
  },
  backgroundColorOsloGrey: {
    backgroundColor: COLOUR.OSLO_GREY,
  },
  backgroundColorPinkishRed: {
    backgroundColor: COLOUR.PINKISH_RED,
  },
  backgroundColorLightBeige: {
    backgroundColor: COLOUR.LIGHT_BEIGE,
  },
  backgroundColorAzure: {
    backgroundColor: COLOUR.AZURE,
  },
  backgroundColorGraniteGray: {
    backgroundColor: COLOUR.GRANITE_GRAY,
  },
  backgroundColorGreyLight: {
    backgroundColor: '#D1D1D1',
  },
  backgroundColorMacaroni: {
    backgroundColor: COLOUR.MACARONI,
  },
  backgroundColorMagicMint: {
    backgroundColor: COLOUR.MAGIC_MINT,
  },
  backgroundColorYellowRed: {
    backgroundColor: COLOUR.YELLOW_RED,
  },
  backgroundColorModal: {
    backgroundColor: COLOUR.MODAL,
  },
  backgroundColorLavenderMist: {
    backgroundColor: COLOUR.LAVENDER_MIST,
  },
  backgroundColorSmokeWhite: {
    backgroundColor: COLOUR.SMOKE_WHITE,
  },
  backgroundColorLavender: {
    backgroundColor: COLOUR.LAVENDER,
  },
  backgroundColorMagnoliaLight: {
    backgroundColor: COLOUR.MAGNOLIA_LIGHT,
  },
  backgroundColorLightPurple: {
    backgroundColor: COLOUR.LIGHT_PURPLE,
  },
  backgroundColorGhostWhite: {
    backgroundColor: COLOUR.GHOST_WHITE,
  },
  backgroundColorViolet: {
    backgroundColor: COLOUR.VIOLET,
  },
  backgroundColorLavenderBlue: {
    backgroundColor: COLOUR.LAVENDER_BLUE,
  },
  backgroundColorLightLavender: {
    backgroundColor: COLOUR.LIGHT_LAVENDER,
  },
  backgroundColorLightishLavender: {
    backgroundColor: COLOUR.LIGHTISH_LAVENDER,
  },
  backgroundColorGrey: {
    backgroundColor: COLOUR.GREY,
  },
  backgroundAmercianSilver: {
    backgroundColor: COLOUR.AMERCIAN_SILVER,
  },
  backgroundColorBlack: {
    backgroundColor: COLOUR.BLACK,
  },
  backgroundColorAliceBlue: {
    backgroundColor: COLOUR.ALICE_BLUE,
  },
  backgroundColorBrightGray: {
    backgroundColor: COLOUR.BRIGHT_GRAY,
  },
  backgroundColorLightGrey: {
    backgroundColor: COLOUR.LIGHT_GREY,
  },
  backgroundColorLightCyan: {
    backgroundColor: COLOUR.LIGHT_CYAN,
  },
  backgroundColorUnbleachedSilk: {
    backgroundColor: COLOUR.UNBLEACHED_SILK,
  },
  backgroundColorTransparent: {
    backgroundColor: 'transparent',
  },
  backgroundColorLavenderPink: {
    backgroundColor: COLOUR.LAVENDER_PINK,
  },
  backgroundColorMagnolia: {
    backgroundColor: COLOUR.MAGNOLIA,
  },
  backgroundColorPinkishGrey: {
    backgroundColor: COLOUR.PINKISH_GREY,
  },
  backgroundColorPowderBlue: {
    backgroundColor: COLOUR.POWDER_BLUE,
  },
  backgroundColorLightGreen: {
    backgroundColor: COLOUR.LIGHT_GREEN,
  },
  backgroundColorLeafGreen: {
    backgroundColor: COLOUR.LEAF_GREEN,
  },
  backgroundColorPaoloVeroneseGreen: {
    backgroundColor: COLOUR.PAOLO_VERONESE_GREEN,
  },
  backgroundColorLightBlue: {
    backgroundColor: COLOUR.LIGHT_BLUE,
  },
  backgroundColorLightishGrey: {
    backgroundColor: COLOUR.LIGHTISH_GREY,
  },
  backgroundColorMistyRose: {
    backgroundColor: COLOUR.MISTY_ROSE,
  },

  // resize mode
  resizeModeCover: {
    resizeMode: 'cover',
  },
  resizeModeContain: {
    resizeMode: 'contain',
  },

  // transform
  transForm180: {
    transform: [{ rotate: '180deg' }],
  },
  transForm90: {
    transform: [{ rotate: '90deg' }],
  },
  transForm270: {
    transform: [{ rotate: '270deg' }],
  },
  transForm45: {
    transform: [{ rotate: '45deg' }],
  },

  // card shadow
  cardShadow: {
    shadowColor: '#101828',
    shadowOffset: {
      width: scaleWidth(1),
      height: scaleWidth(1),
    },
    shadowOpacity: 0.16,
    shadowRadius: scaleWidth(4),
    elevation: scaleWidth(5),
  },

  // tint color
  tintColorBrown: {
    tintColor: COLOUR.BROWN,
  },
});
