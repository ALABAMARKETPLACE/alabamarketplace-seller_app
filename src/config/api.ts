const API = {
  BASE_URL: 'https://apis.alabamarketplace.ng/', //production - live server

  // BRANDING
  COLOR: '#a10244',
  LOGO: 'https://bairuha-bucket.s3.ap-south-1.amazonaws.com/alabamarketplace/logoBox.png',
  NAME: 'Alaba Marketplace',
  CONTACT_MAIL: 'contact@alabamarketplace.com',
  CONTACT_NUMBER: '+91 8848503902',

  //LOGIN AND SIGNUP APIS
  LOGIN_EMAIL: 'auth/login', //POST
  LOGIN_PHONE: 'auth/phone-login', //POST
  LOGIN_GMAIL: 'auth/google-login', //POST
  LOGIN_APPLE: 'auth/apple-login', //POST
  SIGNUP: 'auth/signup', //POST
  FORGOT_PASSWORD: 'auth/forgot-password', //POST
  USER_REFRESH_TOKEN: 'auth/refresh-token', //POST
  REFRESH_ACCOUNT: 'user/refresh-user/', //GET
  USER_LOGOUT: 'auth/signout/', //GET
  USER_CHECK_IFEXIS: 'user/check_user/validate', //POST - check if email/phone exists

  //BUSINESS TYPES
  BUSINESS_TYPE: 'businesstype/', //GET all business types

  //dashboard
  DASHBOARD_DATA: 'coorporate_store/dashboard/', //GET - append store_id to get seller dashboard counts
  CHART_DATA: 'dashboard/statistics', //GET - weekly order statistics (uses storeId from token)
  DASHBOARD_ORDER_STATISTICS: 'dashboard/order_statistics', //GET - order statistics by date
  DASHBOARD_COUNTS: 'dashboard/count', //GET - general counts (uses storeId from token)
  STORE_ADMIN_DASHBOARD: 'coorporate_store/dashboard/admin', //get dashboard info for admin

  //orders
  ORDER_GETCOUNT: 'order/getall', //get all orders count for a store only for seller (uses storeId from token)

  SETTLEMENT_DETAILS: 'settlements/details/', //get total orders, total charges..etc of a store
  SETTLEMENT_DETAILS_HISTORY: 'settlements/history/', //to get settlement history of a store    get
  SETTLEMENT_DETAILS_SUMMARY: 'settlements/summary/', //to get settlement history of a store    get
  SETTLEMENT_DETAILS_CREATE: 'settlements/create', //to add a settlement amount for admin //post
  SETTLEMENT_SELLER: 'settlements/seller/', //to get all settlement history for a store

  //seller
  CORPORATE_STORE_CREATE: 'coorporate_store/create', //post
  CORPORATE_STORE_GETSELLERINFO: 'coorporate_store/details/', //get store details only for store owners
  CORPORATE_STORE_ACCOUNT_DETAILS: 'coorporate_store/account/details', //get, put
  CORPORATE_SELLER_UPDATE: 'coorporate_store/update', // PUT

  //SETTINGS,
  SETTINGS: 'settings/',

  //USER AND ACCOUNT
  USER_CHECK_PHONE: 'auth/checkphone/', //check phone number exist for signup
  USER_CHECK_EMAIL: 'auth/checkEmail/', //check email exist for signup
  USER_DETAILS: 'user/details/', //to get all user info
  USER_PHOTO_UPDATE: 'user/update-photo/', //to add new photo
  USER_CHANGE_PASSWORD: 'user/update-password/', //to change user password

  //Products
  PRODUCTS_GETONE_STORE: 'products/seller/',
  PRODUCTS_UPDATE: 'products/update/', //update
  PRODUCTS_CREATE: 'products/create', //create
  PRODUCTS_DELETE: 'products/delete/', //delete
  PRODUCT_STATUS_UPDATE: 'products/update_status/', //update status
  PRODUCT_IMAGE_UPDATE: 'productimage/update/',
  PROUCTS_IMAGE_UPDATE: 'products/update_image/', //update images
  PROUCTS_COVERIMG_UPDATE: 'products/update_cover_img/', //update images
  PRODUCT_VARIANT_ADD: 'productvariant/add_variants', //add variants[]
  PRODUCT_VARIANT_DELETE: 'productvariant/delete/', //delete variant
  PRODUCT_UPDATE_VARIANTS: 'products/update/variant/',

  //ORDERS APIS
  ORDER: 'order/', // GET , POST , DELETE
  ORDER_GET: 'order/all', //GET
  ORDER_GETONE_SELLER: 'order/get_one/seller/', //get details of an order for seller.
  ORDER_GET_BYSTORE: 'order/store/',
  ORDER_STATUS_UPDATE: 'order/update_status/', //put
  ORDER_CANCEL: 'order/cancel_order/', //put cancel order
  ORDER_ITEMS_GET: 'orderItems/all/',
  ORDER_STATUS_GET: 'orderStatus/all/',

  PRODUCTS_BYSTORE: 'products/bystore', // GET all for a store

  STORE_SEARCH_GETINFO: 'store_search/info/', //to get all details and subcategories of a store.
  PRODUCT_SEARCH_NEW_SINGLE: 'product_search/single',
  PRODUCT_SEARCH_NEW_MULTI: 'product_search/multi',

  //SUBSTITUTION
  SUBSTITUTION_CREATE: 'substitution/create',
  ORDER_SUBSTITUTION_GETALL: 'substitution/details/', //GET
  ORDER_SUBSTITUTION_SUBSTITUTE: 'substitution/substitute/', //TO SUBSTITUTE ORDER USER PUT
  ORDER_SUBSTITUTION_UPDATEORDER: 'substitution/update_order/', //TO SUBSTITUTE ORDER USER PUT

  //REFUNDS
  REFUND_GET: 'refund_request/store/',
  REFUND_DETAIL_GET: 'refund_request/',
  REFUND_APPROVAL: 'refund_request/admin/approve/',

  //NOTIFICATIONS
  NOTIFICATION_GET: 'notifications/all',
  NOTIFICATION_MARK_READ: 'notifications/read/',

  //CATEGORIES
  CATEGORY: 'category', // GET all categories with subcategories (public endpoint)
  CATEGORY_ALL: 'category/all', // GET all (admin only)
  SUB_CATEGORY: 'subCategory/all', // GET all

  //INVOICES
  INVOICE_GET_ONE: 'invoice/get/', //get one invoice with token
  INVOICE_GET: 'invoice/', //get one invoice
  INVOICE: 'invoice/create', // post create a new invoice
  INVOICE_GET_ALL: 'invoice/all', // get all invoices

  //IMAGE UPLOAD
  IMAGE_COMPRESS: 'img_compress/compress',
  FILE_UPLOAD: 'img_compress/file',

  //PAYMENT - PAYSTACK
  PAYSTACK_BANKS: 'paystack-subaccounts/banks/supported', //GET supported banks list
  PAYSTACK_RESOLVE_ACCOUNT: 'paystack-subaccounts/banks/validate', //GET account verification
  PAYMENT_SPLITS_STORE: 'payment-splits/store', //GET payment splits for store
};
export default API;
