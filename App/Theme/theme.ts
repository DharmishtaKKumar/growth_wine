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
  activeOpacity: 0.8,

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
		marginTop:  scaleWidth(-23),
	},
  marginTop24: {
    marginTop: scaleWidth(24),
  },
  marginTop36: {
    marginTop: scaleWidth(36),
  },
  marginTop54: {
    marginTop: scaleWidth(54),
  },

  //margin bottom
   marginBottomMinus29: {
		marginBottom:  scaleWidth(-29),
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
		marginTop:  scaleWidth(-6),
	},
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
   marginRight80: {
    marginRight: scaleWidth(80),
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

  //padding vertical
   paddingVertical2: {
    paddingVertical: scaleWidth(2),
  },
    paddingVertical4: {
    paddingVertical: scaleWidth(4),
  },
  paddingVertical16: {
    paddingVertical: scaleWidth(16),
  },
  paddingVertical24: {
    paddingVertical: scaleWidth(24),
  },

  //padding top
  paddingTop8: {
    paddingTop: scaleWidth(8),
  },
  paddingTop12: {
    paddingTop: scaleWidth(12),
  },
  paddingTop20: {
    paddingTop: scaleWidth(20),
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
  paddingHorizontal16: {
    paddingHorizontal: scaleWidth(16),
  },
  paddingHorizontal30: {
    paddingHorizontal: scaleWidth(30),
  },
  paddingHorizontal40: {
    paddingHorizontal: scaleWidth(40),
  },
  paddingHorizontal90: {
    paddingHorizontal: scaleWidth(90),
  },

  //border radius
  borderRadius6: {
    borderRadius: scaleWidth(6),
  },
  borderRadius8: {
    borderRadius: scaleWidth(8),
  },
  borderRadius48: {
    borderRadius: scaleWidth(48),
  },
  borderRadius56: {
    borderRadius: scaleWidth(56),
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
  borderTopRightRadius24: {
    borderTopRightRadius: scaleWidth(24),
  },

  //width
   Width20: {
    width: scaleWidth(20),
  },
    Width25: {
    width: scaleWidth(25),
  },
    Width75: {
    width: scaleWidth(75),
  },
  Width78: {
    width: scaleWidth(78),
  },
    Width286: {
    width: scaleWidth(286),
  },
  Width330: {
    width: scaleWidth(330),
  },

  //height
  Height4: {
    height: scaleWidth(4),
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
    Height120: {
    height: scaleWidth(120),
  },
  Height288: {
    height: scaleWidth(288),
  },

  //color
  colorPrimary: {
    color: COLOUR.PRIMARY_COLOR,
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
  colorLightBlack: {
    color: COLOUR.lIGHT_BLACK,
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
   backgroundColorYellowRed: {
    backgroundColor: COLOUR.YELLOW_RED,
  },
  backgroundColorModal: {
    backgroundColor: COLOUR.MODAL,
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
});
