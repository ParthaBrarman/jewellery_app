import axios from 'axios';

const baseURL = import.meta.env.VITE_BEAUTY_ECOMMERCE_API_BASEURL;
const indexBannerKey = import.meta.env.VITE_INDEX_BANNER_API_KEY;
const ourProductCategories = import.meta.env.VITE_OUR_PRODUCT_CATEGORIES_API_KEY;
const Faq = import.meta.env.VITE_FAQ_API_KEY;
const brands = import.meta.env.VITE_BRANDS_API_KEY;
const processing = import.meta.env.VITE_PROCESSING_API_KEY;
const Users = import.meta.env.VITE_USERS_API_KEY;
const products = import.meta.env.VITE_ECOMMERCE_PRODUCTS_API_KEY;

const api = axios.create({
  baseURL,
});

export const getAllBanner = () => { // banner api
  return api.get(indexBannerKey);
};

export const getALlOurProductCategories = () => { // product category  api
    return api.get(ourProductCategories);
};

export const getAllAaq = () => { // Faq api
  return api.get(Faq);
};

export const getAllBrand = () => {  // Brands api
  return api.get(brands);
};

export const getAllUsers = () => {  // user api
  return api.get(Users);
};

export const getAllProcessingDta = () => { // processing api
  return api.get(processing);
};

// products api
export const getAllProducts = () => api.get(products);

