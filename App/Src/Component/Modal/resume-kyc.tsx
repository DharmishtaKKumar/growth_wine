/* File : resume-kyc.tsx
 * Description : Drop Down modal component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */
import React from 'react';
import { Modal, Text, View } from 'react-native';

// manual import
import { Styles } from '../../../Theme';

type ResumeKycModalProps = {
  show: boolean;
  step: number;
  onResume: () => void;
  onClose: () => void;
};

const ResumeKycModal: React.FC<ResumeKycModalProps> = (props: ResumeKycModalProps) => {
  // useState variable
  // const [visible, setVisible] = useState<boolean>(props.show);
  // const [step, setStep] = useState<number>(0);

  const _handleClose = () => {
    props.onClose();
  };

  return (
    <Modal
      animationType="fade"
      statusBarTranslucent
      transparent
      visible={props.show}
      onRequestClose={_handleClose}
    >
      <View style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.backgroundColorModal]}>
        <View
          style={[
            Styles.borderTopLeftRadius12,
            Styles.borderTopRightRadius12,
            Styles.backgroundColorWhite,
            Styles.padding16,
            Styles.paddingTop16,
          ]}
        >
          <Text>You’re almost there!</Text>
        </View>
      </View>
    </Modal>
  );
};

export default ResumeKycModal;
