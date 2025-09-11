export const config = {
  whatsapp: {
    mainNumber: '6281354803858',
    generalInquiry: '6281354803858',
    orderMessage: (productTitle: string, productPrice: string) => 
      `Halo Alatacraft, saya tertarik untuk memesan produk ini: ${productTitle} (${productPrice})`,
    generalMessage: 'Halo! Saya tertarik dengan produk kerajinan dari Alatacraft.',
  },
  paymentLogos: {
    bca: 'https://img-wrapper.vercel.app/image?url=https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Bank_Central_Asia_logo.svg/2560px-Bank_Central_Asia_logo.svg.png',
    mandiri: 'https://img-wrapper.vercel.app/image?url=https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Bank_Mandiri_logo_2016.svg/2560px-Bank_Mandiri_logo_2016.svg.png',
    gopay: 'https://img-wrapper.vercel.app/image?url=https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Gopay_logo.svg/2560px-Gopay_logo.svg.png',
    ovo: 'https://img-wrapper.vercel.app/image?url=https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Logo_ovo_purple.svg/1200px-Logo_ovo_purple.svg.png',
    dana: 'https://img-wrapper.vercel.app/image?url=https://upload.wikimedia.org/wikipedia/commons/7/72/Logo_dana_blue.svg',
    seabank: 'https://img-wrapper.vercel.app/image?url=https://www.seabank.co.id/logo-seabank.png',
    qris: 'https://img-wrapper.vercel.app/image?url=https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/QRIS_logo.svg/1200px-QRIS_logo.svg.png',
  },
  shippingLogos: {
    jnt: 'https://img-wrapper.vercel.app/image?url=https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/J%26T_Express_logo.svg/1200px-J%26T_Express_logo.svg.png',
    jne: 'https://img-wrapper.vercel.app/image?url=https://upload.wikimedia.org/wikipedia/id/thumb/e/e0/JNE_logo.svg/1200px-JNE_logo.svg.png',
    sicepat: 'https://img-wrapper.vercel.app/image?url=https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Sicepat_logo.svg/1200px-Sicepat_logo.svg.png',
  },
};
