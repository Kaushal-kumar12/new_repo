import QRCode from 'qrcode';

export const generateGalleryQr = async (url) => QRCode.toDataURL(url, { width: 260, margin: 2 });
