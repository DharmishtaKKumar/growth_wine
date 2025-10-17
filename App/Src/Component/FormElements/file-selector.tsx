import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Platform, Keyboard } from 'react-native';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import { AwsService, Service } from '../../../Service';
import { COLORS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import { ScreenLoader } from '../Others';
import { ImageSelector } from '../Modal';

// Define order card props object data type
type FileSelectorProps = {
  type: number;
  docType: string;
  label: string;
  description: string;
  error: string;
  fileName: string;
  mandatory: boolean;
  onToastError: (msg: string) => void;
  onRemoveDoc: () => void;
  onSelect: (fileUrl: string, type: number) => void;
  onPress: () => void;
};

const FileSelector: React.FC<FileSelectorProps> = (props: FileSelectorProps) => {
  const [type, setType] = useState(props.type);
  const [label, setLabel] = useState(props.label);
  const [description, setDescription] = useState(props.description);
  const [fileName, setFileName] = useState<string>('');
  const [fileLoading, setFileLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [selectorModalVisible, setSelectorModalVisible] = useState<boolean>(false);

  // Update states from props
  useEffect(() => {
    setType(props.type);
    setLabel(props.label);
    setDescription(props.description);
  }, [props.type, props.label, props.description]);

  useEffect(() => setError(props.error), [props.error]);

  useEffect(() => {
    if (!props.fileName) {
      setFileName('');
    } else {
      const defaultUrl = props.fileName;
      setFileName(
        defaultUrl
          .substring(defaultUrl.lastIndexOf('/') + 1)
          .split('?')[0]
          .trim(),
      );
    }
  }, [props.fileName]);

  const _handleImageSelector = () => {
    Keyboard.dismiss();
    setSelectorModalVisible(true);
  };

  const _handleImageSelect = (id: number) => {
    setSelectorModalVisible(false);
    if (id === 1) {
      setTimeout(_handleCamera, 1000);
    } else {
      _handleFileSelection();
    }
  };

  const _handleCamera = async () => {
    const option = { saveToPhotos: true, mediaType: 'photo', includeBase64: false };
    try {
      const document = await launchCamera(option);
      if (!document.assets?.length) return;

      const asset = document.assets[0];
      const file = { name: asset.fileName, uri: asset.uri, type: asset.type };

      if (asset.fileSize > 5242880) {
        props.onToastError('Image should not be greater than 5MB');
        return;
      }

      setFileLoading(true);
      _uploadFile(file);
    } catch (error) {
      console.log('Camera error:', error);
      props.onToastError('Failed to open camera');
    }
  };

  const _handleFileSelection = async () => {
    const options = { saveToPhotos: true, mediaType: 'photo', includeBase64: false };

    if (props.docType === 'image') {
      try {
        setTimeout(
          async () => {
            const document = await launchImageLibrary(options);
            if (!document.assets?.length) return;

            const asset = document.assets[0];
            const file = { name: asset.fileName, uri: asset.uri, type: asset.type };

            if (asset.fileSize > 5242880) {
              props.onToastError('Image should not be greater than 5MB');
              return;
            }

            setFileLoading(true);
            _uploadFile(file);
          },
          Platform.OS === 'android' ? 0 : 1000,
        );
      } catch (error) {
        console.log('Image picker error:', error);
        props.onToastError('Failed to select image');
      }
    } else {
      // PDF upload (placeholder for your DocumentPicker logic)
    }
  };

  const _uploadFile = async (file: any) => {
    const api = 'file/upload';
    const isGet = false;
    const params = { type: file.type, file: file.name, is_public: false };

    try {
      const response = await Service(isGet, api, params);
      if (response.status_code === 200) {
        const aws_fields = response.data.upload_info.fields;
        const aws_url = response.data.upload_info.url;

        try {
          const awsResponse = await AwsService(aws_fields, file, aws_url);
          if (awsResponse.status === 'ok') {
            setFileName(file.name);
            setFileLoading(false);
            props.onSelect(response.data.view_info, type);
          } else {
            props.onToastError(awsResponse.message);
            setFileLoading(false);
          }
        } catch (error) {
          props.onToastError(error);
          setFileLoading(false);
        }
      } else {
        props.onToastError(response?.message || 'Upload failed');
        setFileLoading(false);
      }
    } catch (error) {
      console.log(api + ' error |', error);
      setFileLoading(false);
    }
  };

  const _handleRemove = () => {
    setFileName('');
    props.onRemoveDoc();
  };

  return (
    <View>
      <View style={[Styles.row, Styles.padding12]}>
        <View
          style={[
            Styles.HeightWidth38,
            Styles.borderRadius32,
            Styles.borderWidth4,
            Styles.borderBottomColorGrey,
            Styles.marginRight8,
            Styles.marginTop4,
            Styles.center,
          ]}
        >
          <Icon
            name={'cloud-add'}
            size={scaleWidth(16)}
            color={fileName ? COLORS.SUCCESS_GREEN : COLORS.BLACK}
          />
        </View>

        <View>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize14,
              Styles.lineHeight20,
              Styles.colorBlack,
            ]}
          >
            {label}
            {props.mandatory && <Text style={[Styles.colorErrorRed]}>*</Text>}
          </Text>
          <Text
            style={[
              Styles.Width254,
              Styles.poppinsRegular,
              Styles.fontSize10,
              Styles.lineHeight14,
              Styles.colorTextGrey,
              Styles.marginTop6,
            ]}
          >
            {description}
          </Text>

          {!fileName && !fileLoading ? (
            <TouchableOpacity style={[Styles.marginTop16]} onPress={_handleImageSelector}>
              <Text
                style={[
                  Styles.poppinsSemiBold,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorPrimary,
                ]}
              >
                Upload file
              </Text>
            </TouchableOpacity>
          ) : fileLoading ? (
            <View style={[Styles.marginTop32, Styles.flexOne]}>
              <ScreenLoader type={2} />
            </View>
          ) : (
            <View style={[Styles.marginTop6]}>
              <View style={[Styles.rowCenter]}>
                <View
                  style={[
                    Styles.HeightWidth22,
                    Styles.borderRadius20,
                    Styles.borderWidth2,
                    Styles.borderColorGreen,
                    Styles.marginRight8,
                    Styles.center,
                  ]}
                >
                  <Icon name={'click'} size={scaleWidth(8)} color={COLORS.SUCCESS_GREEN} />
                </View>
                <View
                  style={[
                    Styles.flexOne,
                    Styles.Height4,
                    Styles.backgroundColorLeafGreen,
                    Styles.borderRadius8,
                  ]}
                />
              </View>
              <View style={[Styles.rowSpaceCenter, Styles.marginTop4]}>
                <Text
                  style={[
                    Styles.Width200,
                    Styles.poppinsRegular,
                    Styles.fontSize10,
                    Styles.lineHeight14,
                    Styles.colorBlack,
                  ]}
                >
                  {fileName} added successfully
                </Text>
                <TouchableOpacity style={[Styles.alignSelfFlexEnd]} onPress={_handleRemove}>
                  <Text
                    style={[
                      Styles.poppinsSemiBold,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.colorErrorRed,
                    ]}
                  >
                    Remove
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </View>

      {/* text input error */}
      {error ? (
        <Text
          style={[
            Styles.poppinsRegular,
            Styles.fontSize12,
            Styles.lineHeight16,
            Styles.colorErrorRed,
          ]}
          numberOfLines={1}
        >
          {'* '}
          {error}
        </Text>
      ) : null}

      {/* divider */}
      <View style={[Styles.Height1, Styles.backgroundLavenderLite, Styles.marginVertical8]} />

      {/* image selector modal */}
      {selectorModalVisible && (
        <ImageSelector
          show={selectorModalVisible}
          onSelect={_handleImageSelect}
          onClose={() => setSelectorModalVisible(false)}
        />
      )}
    </View>
  );
};

export default FileSelector;
