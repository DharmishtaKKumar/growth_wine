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
  flexOne: {
    flex: 1,
  },
  flexGrowOne: {
    flexGrow: 1,
  },
  flexShrink: {
    flexShrink: 1,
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
  fontSize22: {
    fontSize: scaleWidth(22),
  },
  fontSize32: {
    fontSize: scaleWidth(32),
  },

  //line height
  lineHeight12: {
    lineHeight: scaleWidth(12),
  },
  lineHeight14: {
    lineHeight: scaleWidth(14),
  },
  fontSize24: {
    fontSize: scaleWidth(24),
  },

  //line height
  lineHeight10: {
    lineHeight: scaleWidth(10),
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
  lineHeight30: {
    lineHeight: scaleWidth(30),
  },
  lineHeight40: {
    lineHeight: scaleWidth(40),
  },
  lineHeight28: {
    lineHeight: scaleWidth(28),
  },

  //complete margin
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
  marginTopMinus23: {
    marginTop: scaleWidth(-23),
  },
  marginTopMinus15: {
    marginTop: scaleWidth(-15),
  },
  marginTop4: {
    marginTop: scaleWidth(4),
  },
  marginTop8: {
    marginTop: scaleWidth(8),
  },
  marginTop16: {
    marginTop: scaleWidth(16),
  },
  marginTop20: {
    marginTop: scaleWidth(20),
  },
  marginTop24: {
    marginTop: scaleWidth(24),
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
  marginTop54: {
    marginTop: scaleWidth(54),
  },

  //margin bottom
  marginBottomMinus29: {
    marginBottom: scaleWidth(-29),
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
  marginBottom16: {
    marginBottom: scaleWidth(16),
  },
  marginBottom42: {
    marginBottom: scaleWidth(42),
  },
  marginBottom220: {
    marginBottom: scaleWidth(220),
  },

  //margin right
  marginRightMinus6: {
    marginTop: scaleWidth(-6),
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
  marginRight2: {
    marginRight: scaleWidth(2),
  },
  marginRight4: {
    marginRight: scaleWidth(4),
  },
  marginRight8: {
    marginRight: scaleWidth(8),
  },
  marginRight16: {
    marginRight: scaleWidth(16),
  },
  marginRight60: {
    marginRight: scaleWidth(60),
  },
  marginRight80: {
    marginRight: scaleWidth(80),
  },
  marginRight10: {
    marginRight: scaleWidth(10),
  },

  //margin left
  marginLeft4: {
    marginLeft: scaleWidth(4),
  },
  marginLeft8: {
    marginLeft: scaleWidth(8),
  },
  marginLeft16: {
    marginLeft: scaleWidth(16),
  },
  marginLeft60: {
    marginLeft: scaleWidth(60),
  },

  //padding vertical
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
  paddingVertical24: {
    paddingVertical: scaleWidth(24),
  },

  // margin vertical
  marginVertical4: {
    marginVertical: scaleWidth(4),
  },
  marginVertical8: {
    marginVertical: scaleWidth(8),
  },

  marginVertical16: {
    marginVertical: scaleWidth(16),
  },

  // margin horizontal
  marginHorizontal60: {
    marginHorizontal: scaleWidth(60),
  },

  // padding
  padding8: {
    padding: scaleWidth(8),
  },
  padding12: {
    padding: scaleWidth(12),
  },
  padding16: {
    padding: scaleWidth(16),
  },

  //padding vertical

  //padding top
  paddingTop2: {
    paddingTop: scaleWidth(2),
  },
  paddingTop4: {
    paddingTop: scaleWidth(4),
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
  paddingTop32: {
    paddingTop: scaleWidth(32),
  },

  //padding right
  paddingRight4: {
    paddingRight: scaleWidth(4),
  },

  // padding horizontal
  paddingHorizontal6: {
    paddingHorizontal: scaleWidth(6),
  },
  // padding left
  paddingLeft4: {
    paddingLeft: scaleWidth(4),
  },
  paddingLeft8: {
    paddingLeft: scaleWidth(8),
  },
  paddingHorizontal4: {
    paddingHorizontal: scaleWidth(4),
  },
  paddingHorizontal8: {
    paddingHorizontal: scaleWidth(8),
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
  paddingBottom8: {
    paddingBottom: scaleWidth(8),
  },
  paddingBottom12: {
    paddingBottom: scaleWidth(12),
  },
  paddingBottom16: {
    paddingBottom: scaleWidth(16),
  },
  paddingBottom32: {
    paddingBottom: scaleWidth(32),
  },

  // border width
  borderWidth1: {
    borderWidth: 1,
  },

  // border bottom width
  borderBottomWidth1: {
    borderBottomWidth: 1,
  },

  //border radius
  borderRadius4: {
    borderRadius: scaleWidth(4),
  },
  borderRadius6: {
    borderRadius: scaleWidth(6),
  },
  borderRadius8: {
    borderRadius: scaleWidth(8),
  },
  borderRadius16: {
    borderRadius: scaleWidth(16),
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
  borderRadius82: {
    borderRadius: scaleWidth(82),
  },
  borderTopLeftRadius4: {
    borderTopLeftRadius: scaleWidth(4),
  },
  borderTopLeftRadius14: {
    borderTopLeftRadius: scaleWidth(14),
  },
  borderTopLeftRadius16: {
    borderTopLeftRadius: scaleWidth(16),
  },
  borderTopLeftRadius24: {
    borderTopLeftRadius: scaleWidth(24),
  },
  borderBottomLeftRadius8: {
    borderBottomLeftRadius: scaleWidth(8),
  },
  borderBottomLeftRadius16: {
    borderBottomLeftRadius: scaleWidth(16),
  },
  borderBottomRightRadius16: {
    borderBottomRightRadius: scaleWidth(16),
  },
  borderTopRightRadius24: {
    borderTopRightRadius: scaleWidth(24),
  },

  // border color
  borderColorPrimary: {
    borderColor: COLOUR.PRIMARY,
  },
  borderColorGrey: {
    borderColor: COLOUR.GREY,
  },
  borderBottomColorLightPink: {
    borderBottomColor: COLOUR.LIGHT_PINK,
  },
  borderBottomColorWhite: {
    borderBottomColor: COLOUR.WHITE,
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
  HeightWidth18: {
    width: scaleWidth(18),
    height: scaleWidth(18),
  },
  HeightWidth20: {
    width: scaleWidth(20),
    height: scaleWidth(20),
  },
  HeightWidth40: {
    width: scaleWidth(40),
    height: scaleWidth(40),
  },
  HeightWidth48: {
    width: scaleWidth(48),
    height: scaleWidth(48),
  },

  //width
  FullWidth: {
    width: '100%',
  },
  Width1: {
    width: scaleWidth(1),
  },
  Width8: {
    width: scaleWidth(8),
  },
  Width12: {
    width: scaleWidth(12),
  },
  Width20: {
    width: scaleWidth(20),
  },
  Width25: {
    width: scaleWidth(25),
  },
  Width75: {
    width: scaleWidth(75),
  },
  Width30: {
    width: scaleWidth(30),
  },
  Width32: {
    width: scaleWidth(32),
  },
  Width40: {
    width: scaleWidth(40),
  },
  Width47: {
    width: scaleWidth(47),
  },
  Width78: {
    width: scaleWidth(78),
  },
  Width82: {
    width: scaleWidth(82),
  },
  Width116: {
    width: scaleWidth(116),
  },
  Width156: {
    width: scaleWidth(156),
  },
  Width286: {
    width: scaleWidth(286),
  },
  Width176: {
    width: scaleWidth(176),
  },
  Width139: {
    width: scaleWidth(139),
  },
  Width148: {
    width: scaleWidth(148),
  },
  Width250: {
    width: scaleWidth(250),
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
  Width330: {
    width: scaleWidth(330),
  },

  //height
  Height4: {
    height: scaleWidth(4),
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
  Height1: {
    height: scaleWidth(1),
  },
  Height3: {
    height: scaleWidth(3),
  },
  Height12: {
    height: scaleWidth(12),
  },
  Height15: {
    height: scaleWidth(15),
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
  Height120: {
    height: scaleWidth(120),
  },
  Height24: {
    height: scaleWidth(24),
  },
  Height36: {
    height: scaleWidth(36),
  },
  Height40: {
    height: scaleWidth(40),
  },
  Height48: {
    height: scaleWidth(48),
  },
  Height52: {
    height: scaleWidth(52),
  },
  Height202: {
    height: scaleWidth(202),
  },
  Height116: {
    height: scaleWidth(116),
  },
  Height128: {
    height: scaleWidth(128),
  },
  Height288: {
    height: scaleWidth(288),
  },
  Height336: {
    height: scaleWidth(336),
  },

  //color
  colorPrimary: {
    color: COLOUR.PRIMARY_COLOR,
  },
  colorGreen: {
    color: COLOUR.GREEN,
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
  colorBlack: {
    color: COLOUR.BLACK,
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
  colorTransparent: {
    color: 'transparent',
  },
  colorKeyLime: {
    color: COLOUR.KEY_LIME,
  },
  colorOrange: {
    color: COLOUR.ORANGE,
  },

  //background color
  backgroundPrimaryColor: {
    backgroundColor: COLOUR.PRIMARY_COLOR,
  },
  backgroundDarkPurple: {
    backgroundColor: COLOUR.DARK_PURPLE,
  },
  backgroundJasmineShade: {
    backgroundColor: COLOUR.JASMINE_SHADE,
  },
  backgroundColorWhite: {
    backgroundColor: COLOUR.WHITE,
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
  backgroundColorBlack: {
    backgroundColor: COLOUR.BLACK,
  },
  backgroundColorLightGrey: {
    backgroundColor: COLOUR.LIGHT_GREY,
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
  colorLightBlack: {
    color: '#1D1D1B',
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
});
