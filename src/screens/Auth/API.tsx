// Base URL
const BASE_URL = 'https://applubricant.vandemileagerlubricant.com/public/api/';
const BASE_URL_IMG = 'https://applubricant.vandemileagerlubricant.com/image/';
const BASE_URL_IMGS = 'https://applubricant.vandemileagerlubricant.com/images/';
// API Endpoints
const API = {
  // baseUrlImg :BASE_URL_IMG,
  imageBaseUrl: BASE_URL_IMG,
  getUserAccount: `${BASE_URL}get_useraccount`,
  getProduct: `${BASE_URL}get_porduct`,
  getProductPrice: `${BASE_URL}get_productprice`,
  getOrderhistory:`${BASE_URL}get_orderhistory`,
  getOrder:`${BASE_URL}get_order`,
  getPorductrandom:`${BASE_URL}get_porductrandom`,
  getProductprice:`${BASE_URL}get_productprice`,
  getCategory:`${BASE_URL}get_category`,
  getPorduct:`${BASE_URL}get_porduct`,
  // getProductprice:`${BASE_URL}get_productprice`,
  getCategoryvehicle:`${BASE_URL}get_categoryvehicle`,
  getProductjunction:`${BASE_URL}get_productjunction`,
  getDisributer : `${BASE_URL}get_disributer`,
  getOrderlist :`${BASE_URL}get_orderlist`,
};

export default API;
 