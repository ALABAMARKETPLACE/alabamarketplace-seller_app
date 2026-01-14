import API from '../config/api';
import {Store} from '../redux/store';

const GET = async (url: any, params: any = {}, signal: any = null) => {
  return new Promise(async (resolve, reject) => {
    const user: any = Store.getState()?.Auth?.user;
    const token = user?.token || ' '; // Allow requests without token (for registration, public endpoints)

    try {
      // Build query string from params if provided
      const queryParams = params && Object.keys(params).length > 0
        ? '?' + new URLSearchParams(params).toString()
        : '';
      const fullUrl = API.BASE_URL + url + queryParams;

      const response = await fetch(fullUrl, {
        ...(signal && {signal}),
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      const json = await response.json();
      resolve(json);
    } catch (error: any) {
      console.log('GET Error:', url, error?.message);
      resolve({status: false, message: error?.message || 'Network error'});
    }
  });
};

const POST = async (url: any, body: any) => {
  return new Promise(async (resolve, reject) => {
    const user: any = Store.getState()?.Auth?.user;
    const token = user?.token;

    try {
      const response = await fetch(API.BASE_URL + url, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          ...(token && {Authorization: `Bearer ${token}`}),
        },
        body: JSON.stringify(body),
      });

      const json = await response.json();
      resolve(json);
    } catch (error: any) {
      console.log('POST Error:', url, error?.message);
      resolve({status: false, message: error?.message || 'Network error'});
    }
  });
};

const PUT = async (url: any, body: any) => {
  return new Promise(async (resolve, reject) => {
    const user: any = Store.getState()?.Auth?.user;
    const token = user?.token;

    if (!token) {
      console.log('PUT: No auth token available');
      resolve({status: false, message: 'No auth token'});
      return;
    }

    try {
      const response = await fetch(API.BASE_URL + url, {
        method: 'PUT',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      const json = await response.json();
      resolve(json);
    } catch (error: any) {
      console.log('PUT Error:', url, error?.message);
      resolve({status: false, message: error?.message || 'Network error'});
    }
  });
};

const DELETE = async (url: any) => {
  return new Promise(async (resolve, reject) => {
    const user: any = Store.getState()?.Auth?.user;
    const token = user?.token;

    if (!token) {
      console.log('DELETE: No auth token available');
      resolve({status: false, message: 'No auth token'});
      return;
    }

    try {
      const response = await fetch(API.BASE_URL + url, {
        method: 'DELETE',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      const json = await response.json();
      resolve(json);
    } catch (error: any) {
      console.log('DELETE Error:', url, error?.message);
      resolve({status: false, message: error?.message || 'Network error'});
    }
  });
};

// Image compression - DO NOT set Content-Type header for multipart/form-data
// React Native/fetch will automatically set the correct boundary
const COMPRESS_IMAGE = async (formData: FormData) => {
  return new Promise(async (resolve) => {
    try {
      const response = await fetch(API.BASE_URL + API.IMAGE_COMPRESS, {
        method: 'POST',
        body: formData,
        // Don't set Content-Type header - let fetch handle multipart/form-data boundary
      });
      const json = await response.json();
      if (json?.Location || json?.data?.Location) {
        resolve({
          status: true,
          url: json?.Location || json?.data?.Location,
          Location: json?.Location || json?.data?.Location,
          ...json,
        });
      } else {
        resolve({status: false, message: json?.message || 'Upload failed'});
      }
    } catch (error: any) {
      console.log('COMPRESS_IMAGE error:', error);
      resolve({status: false, message: error?.message || 'Upload failed'});
    }
  });
};

const UPLOAD_FILE = async (formData: FormData) => {
  return new Promise(async (resolve) => {
    try {
      const response = await fetch(API.BASE_URL + API.FILE_UPLOAD, {
        method: 'POST',
        body: formData,
        // Don't set Content-Type header - let fetch handle multipart/form-data boundary
      });
      const json = await response.json();
      if (json?.Location || json?.data?.Location) {
        resolve({
          status: true,
          url: json?.Location || json?.data?.Location,
          Location: json?.Location || json?.data?.Location,
          ...json,
        });
      } else {
        resolve({status: false, message: json?.message || 'Upload failed'});
      }
    } catch (error: any) {
      console.log('UPLOAD_FILE error:', error);
      resolve({status: false, message: error?.message || 'Upload failed'});
    }
  });
};

export {GET, POST, PUT, DELETE, COMPRESS_IMAGE, UPLOAD_FILE};
