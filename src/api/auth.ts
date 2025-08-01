import axiosLotus from './axiosLotus';

export const login = async (email: string, password: string) => {
  try {
    const response = await axiosLotus.post('/api/login', {
      email,
      password,
    });
    
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message || 'Đăng nhập thất bại');
  }
};

export const registerEmail = async (email: string, password: string) => {
  try {
    const response = await axiosLotus.post('/api/register/email', {
      email,
      password,
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message || 'Đăng ký thất bại');
  }
};

export const registerComplete = async (token: string, userData: {
  name: string;
  role: 'student' | 'teacher';
  classId?: string;
}) => {
  try {
    const response = await axiosLotus.post('/api/register/complete', {
      token,
      ...userData,
    });
    
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message || 'Đã xảy ra lỗi trong quá trình đăng ký.');
  }
};
