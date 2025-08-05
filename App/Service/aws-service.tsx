/*
 *   File : aws.tsx
 *   Author Author URI : https://evoqins.com
 *   Description : aws file upload service
 *   Integrations : axios
 *   Version : v1.1
 */
import axios from 'axios';

type AwsServiceParams = Record<string, string | number>;
type AwsFile = {
  uri: string;
  type: string;
  name: string;
};

const AwsService = async (
  params: AwsServiceParams,
  file: AwsFile,
  url: string,
): Promise<{ status: 'ok' } | { status: false; message: string }> => {
  try {
    const AWS_BASE_URL = url;
    const formData = new FormData();

    // Append form data
    Object.entries(params).forEach(([key, value]) => {
      formData.append(key, value);
    });

    formData.append('file', {
      uri: file.uri,
      type: file.type,
      name: file.name,
    });

    formData.append('Content-Type', file.type);

    const config = {
      method: 'post' as const,
      url: AWS_BASE_URL,
      headers: {
        'Content-Type': 'multipart/form-data',
        Accept: 'application/json',
        'cache-control': 'no-cache',
      },
      data: formData,
      timeout: 60000,
      transformRequest: (data: FormData) => data,
    };

    await axios(config);

    return { status: 'ok' };
  } catch (error) {
    console.log('AWS Upload Error:', error);
    return {
      status: false,
      message: 'We are facing issues with our third-party service providers. Please try later.',
    };
  }
};

export default AwsService;
