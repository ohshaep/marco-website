import QRCode from 'qrcode';

export function useQRCode() {
  const generateQRCode = async (text: string, options?: QRCode.QRCodeToDataURLOptions) => {
    try {
      return await QRCode.toDataURL(text, {
        margin: 2,
        ...options
      });
    }
    catch (error) {
      console.error('生成二维码失败', error);
      return '';
    }
  };

  return {
    generateQRCode
  };
}
