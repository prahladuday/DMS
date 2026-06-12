const Theme = {
  colors: {
    primary: '#2B9EFF',
    secondary: '#34cbb7',
    cardbg:'rgba(255, 255, 255, 0.2)',
    white: '#ffffff',
    lightWhite: 'rgba(255, 255, 255, 0.83)',
    placeholder: 'rgba(255, 255, 255, 0.71)',
    border: 'rgba(255, 255, 255, 0.32)',
    label: 'rgba(255,255,255,0.85)',
    shadow: 'rgba(0, 0, 0, 0.15)',
    buttonBorder: 'rgba(0, 105, 158, 0.42)',
  },
  
  fonts: {
    size: {
      title: 20,
      text: 16,
      label: 14,
    },
    weight: {
      bold: '600',
      regular: 'normal',
    },
  },
  spacing: {
    padding: 20,
    marginBottom: 25,
    inputPadding: 12,
    borderRadius: 12,
    cardRadius: 20,
  },
  images: {
    background: require('../img/Pattern-bg/13.png'),
    logo: require('../img/logo/crmLanding.png'),
  },
};

export default Theme;
