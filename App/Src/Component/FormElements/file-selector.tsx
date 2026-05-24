/* File : file-selector.tsx
 * Description : file selector component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */

import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, Keyboard, Image, Platform } from 'react-native';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import { pick, types } from '@react-native-documents/picker';

// manual import
import { AwsService, Service } from '../../../Service';
import { COLORS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import { ScreenLoader } from '../Others';
import { ImageSelector } from '../Modal';
import Images from '../../../Assets/Images';

type FileSelectorProps = {
  type: number;
  docType: string;
  label: string;
  error: string;
  fileName: string;
  mandatory: boolean;
  onToastError: (msg: string) => void;
  onRemoveDoc: () => void;
  onSelect: (fileUrl: string, type: number) => void;
};

const FileSelector: React.FC<FileSelectorProps> = (props) => {
  // constant variable
  const DOC_TYPE = [types.pdf, types.images];
  const isPickingRef = useRef(false);
  const pendingActionRef = useRef<null | 'camera' | 'file'>(null);

  const [type, setType] = useState(props.type);
  const [label, setLabel] = useState(props.label);
  const [fileName, setFileName] = useState<string>('');
  const [fileSize, setFileSize] = useState<string>(''); // store file size
  const [fileLoading, setFileLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [selectorModalVisible, setSelectorModalVisible] = useState<boolean>(false);

  // Sync props
  useEffect(() => {
    setType(props.type);
    setLabel(props.label);
  }, [props.type, props.label]);

  useEffect(() => setError(props.error), [props.error]);

  useEffect(() => {
    if (!props.fileName) {
      setFileName('');
      setFileSize('');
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

  // convert bytes → readable format
  const _formatFileSize = (bytes: number) => {
    if (!bytes) return '';
    const mb = bytes / (1024 * 1024);
    if (mb < 1) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${mb.toFixed(1)} MB`;
  };

  const _handleImageSelector = () => {
    Keyboard.dismiss();
    setSelectorModalVisible(true);
  };

  const _handleImageSelect = (id: number) => {
    pendingActionRef.current = id === 1 ? 'camera' : 'file';
    setSelectorModalVisible(false);
    // Android: Modal.onDismiss is iOS-only, fall back to a timeout.
    if (Platform.OS === 'android') {
      setTimeout(_runPendingAction, 300);
    }
  };

  const _runPendingAction = () => {
    const action = pendingActionRef.current;
    pendingActionRef.current = null;
    if (action === 'camera') {
      _handleCamera();
    } else if (action === 'file') {
      _handleFileSelection();
    }
  };

  const _handleCamera = async () => {
    const option = { saveToPhotos: true, mediaType: 'photo', includeBase64: false };
    try {
      const document = await launchCamera(option);
      console.log('document', JSON.stringify(document));
      if (!document.assets?.length) return;

      const asset = document.assets[0];
      const file = { name: asset.fileName, uri: asset.uri, type: asset.type };

      if (asset.fileSize > 5242880) {
        props.onToastError('Image should not be greater than 5MB');
        return;
      }

      setFileSize(_formatFileSize(asset.fileSize));
      setFileLoading(true);
      _uploadFile(file);
    } catch (error) {
      console.log('Camera error:', error);
      props.onToastError('Failed to open camera');
    }
  };

  const _handleFileSelection = async () => {
    try {
      setSelectorModalVisible(false);

      if (props.docType === 'image') {
        const options = {
          mediaType: 'photo',
          includeBase64: false,
          selectionLimit: 1,
          quality: 1,
        };

        const result = await launchImageLibrary(options);

        if (result.didCancel) {
          console.log('User cancelled image picker');
          return;
        }

        if (!result.assets?.length) {
          props.onToastError('No image selected');
          return;
        }

        const asset = result.assets[0];
        const file = {
          name: asset.fileName,
          uri: asset.uri,
          type: asset.type,
        };

        console.log('file name ==>', file);

        if (asset.fileSize && asset.fileSize > 5 * 1024 * 1024) {
          props.onToastError('Image should not be greater than 5MB');
          return;
        }

        setFileSize(_formatFileSize(asset.fileSize || 0));
        setFileLoading(true);
        await _uploadFile(file);
      } else if (props.docType === 'pdf') {
        if (isPickingRef.current) return;
        isPickingRef.current = true;
        try {
          const documents = await pick({
            type: DOC_TYPE,
            allowMultiSelection: false,
          });
          if (!documents?.length) return;
          const doc = documents[0];
          const file = {
            name: doc.name,
            uri: doc.uri,
            type: doc.nativeType || 'application/pdf',
          };
          console.log('file name ==>', file);
          if (doc.size && doc.size > 5 * 1024 * 1024) {
            props.onToastError('Document should not be greater than 5MB');
            return;
          }
          if (doc.nativeType === 'image/gif') {
            props.onToastError('GIF uploads are not allowed');
            return;
          }
          setFileSize(_formatFileSize(doc.size || 0));
          setFileLoading(true);
          await _uploadFile(file);
        } catch (err: any) {
          if (err instanceof Error && err.message?.toLowerCase().includes('canceled')) {
            console.log('User cancelled document picker');
            return;
          }
          console.log('Document picker error:', err);
          props.onToastError('Something went wrong');
        } finally {
          isPickingRef.current = false;
        }
      }
    } catch (error) {
      console.log('File selection error:', error);
      props.onToastError('Failed to select file');
    }
  };

  const _uploadFile = async (file: any) => {
    const api = 'general/upload';
    const isGet = false;
    const params = {
      type: file.type,
      file: file.name,
      is_public: false,
    };

    try {
      const response = await Service(isGet, api, params);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code === 200) {
        const aws_fields = response?.data?.upload_info?.fields;
        const aws_url = response?.data?.upload_info?.url;

        try {
          const awsResponse = await AwsService(aws_fields, file, aws_url);
          if (awsResponse?.status === 'ok') {
            setFileName(file.name);
            setFileLoading(false);
            props.onSelect(response?.data?.view_info, type);
          } else {
            props.onToastError(awsResponse?.message);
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
    setFileSize('');
    props.onRemoveDoc();
  };

  return (
    <View>
      <View>
        <Text
          style={[
            Styles.poppinsMedium,
            Styles.fontSize12,
            Styles.lineHeight14,
            Styles.colorBlack,
            Styles.marginBottom8,
          ]}
        >
          Upload your {label}
          {props.mandatory && <Text style={[Styles.colorErrorRed]}>*</Text>}
        </Text>

        {!fileName ? (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={_handleImageSelector}
            style={[
              Styles.paddingHorizontal16,
              Styles.paddingVertical10,
              Styles.borderRadius12,
              Styles.borderWidth2,
              Styles.borderStyleDashed,
              Styles.borderColorLavender,
              Styles.alignItemsCenter,
              fileLoading == true && Styles.Height90,
            ]}
          >
            <View>
              {fileLoading == true ? (
                <View style={[]}>
                  <ScreenLoader type={2} />
                </View>
              ) : (
                <View style={[Styles.alignItemsCenter]}>
                  <View
                    style={[
                      Styles.Height24,
                      Styles.Width24,
                      Styles.backgroundColorMagnoliaLight,
                      Styles.center,
                      Styles.borderRadius16,
                      Styles.marginBottom8,
                    ]}
                  >
                    <Icon name="upload" size={scaleWidth(16)} color={COLORS.LAVENDER} />
                  </View>
                  <Text
                    style={[
                      Styles.colorPrimary,
                      Styles.poppinsSemiBold,
                      Styles.fontSize14,
                      Styles.lineHeight16,
                      Styles.marginBottom8,
                    ]}
                  >
                    Click to upload
                  </Text>
                  <Text
                    style={[
                      Styles.colorGraniteGray,
                      Styles.poppinsRegular,
                      Styles.fontSize10,
                      Styles.lineHeight14,
                    ]}
                  >
                    PNG, JPG or PDF (max. 5MB)
                  </Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        ) : (
          // uploaded file View
          <View
            style={[
              Styles.paddingHorizontal16,
              Styles.paddingVertical10,
              Styles.borderRadius12,
              Styles.borderWidth2,
              Styles.borderColorLavender,
            ]}
          >
            <View style={[Styles.rowSpaceCenter]}>
              <View style={[Styles.rowCenter, Styles.flexOne]}>
                <Image source={Images.pdf} style={[Styles.HeightWidth40, Styles.marginRight12]} />
                <View style={[Styles.flexOne]}>
                  <Text
                    style={[
                      Styles.poppinsMedium,
                      Styles.fontSize14,
                      Styles.lineHeight16,
                      Styles.colorBlack,
                    ]}
                    numberOfLines={2}
                  >
                    {fileName}
                  </Text>
                  <Text
                    style={[
                      Styles.poppinsRegular,
                      Styles.fontSize12,
                      Styles.lineHeight14,
                      Styles.colorGraniteGray,
                    ]}
                  >
                    {fileSize || '—'}
                  </Text>
                </View>
              </View>
              <View style={[Styles.rowCenter]}>
                <View style={[Styles.Height36, Styles.Width36, Styles.center, Styles.marginRight4]}>
                  <Icon name="check-filled" size={scaleWidth(20)} color={COLORS.SUCCESS_GREEN} />
                </View>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={_handleRemove}
                  hitSlop={{ right: 10, left: 10, bottom: 10, top: 10 }}
                  style={[Styles.Height36, Styles.center]}
                >
                  <Icon name="delete" size={scaleWidth(16)} color={COLORS.GRANITE_GRAY} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Progress bar remains as 100% */}
            <View style={[Styles.marginTop8, Styles.rowCenter]}>
              <View
                style={[
                  Styles.Height6,
                  Styles.flexOne,
                  Styles.borderRadius8,
                  Styles.backgroundColorSuccessGreen,
                ]}
              />
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.colorBlack,
                  Styles.fontSize14,
                  Styles.lineHeight16,
                  Styles.marginLeft8,
                ]}
              >
                100%
              </Text>
            </View>
          </View>
        )}
      </View>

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

      <ImageSelector
        show={selectorModalVisible}
        type={props.docType == 'image' ? 1 : 2}
        onSelect={_handleImageSelect}
        onClose={() => setSelectorModalVisible(false)}
        onDismiss={_runPendingAction}
      />
    </View>
  );
};

export default FileSelector;
