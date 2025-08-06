/*
 *   File : create-goal.jsx
 *   Author URI : https://evoqins.com
 *   Description : create gaol modal
 *   Integrations : react-native-calendar-picker
 *   Version : v1.1
 */
import React from 'react';
import { View, Text, Modal } from 'react-native';
import { Styles } from '../../../Theme';
// Define the type of data object
type CreateGoalProps = {
  show: boolean;
  title: string;
  loading: boolean;
  onClose: () => void;
  onSelection: (amount: number) => void;
};

const CreateGoal: React.FC<CreateGoalProps> = (props: CreateGoalProps) => {
  // on close modal
  const _onClose = () => {
    props.onClose();
  };
  return (
    <Modal
      statusBarTranslucent
      animationType={'fade'}
      transparent={true}
      visible={props.show}
      onRequestClose={() => _onClose()}
    >
      <View
        style={[
          Styles.flexOne,
          Styles.alignItemsCenter,
          Styles.justifyFlexEnd,
          Styles.backgroundColorModal,
        ]}
      >
        <View
          style={[
            Styles.Width352,
            Styles.padding16,
            Styles.borderTopLeftRadius24,
            Styles.borderTopRightRadius24,
            Styles.backgroundColorWhite,
          ]}
        >
          <Text>Hii</Text>
        </View>
      </View>
    </Modal>
  );
};

export default CreateGoal;
