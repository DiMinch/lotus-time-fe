import axiosLotus from './axiosLotus';

export const login = async (email: string, password: string) => {
  try {
    const params = new URLSearchParams();
    params.append('username', email);
    params.append('password', password);
    
    const response = await axiosLotus.post('/api/auth/login', params, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
    
    if (response.data.access_token) {
      localStorage.setItem('access_token', response.data.access_token);
    }
    
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.detail || 'Đăng nhập không thành công');
  }
};

export const registerEmail = async (email: string, password: string, passwordConfirmation: string) => {
  try {
    const response = await axiosLotus.post('/api/auth/register', {
      email,
      password,
      password_confirm: passwordConfirmation,
    });
    return response.data;
  } catch (error: any) {
    console.error(error?.response?.data || error);
    throw new Error(error?.response?.data?.message || 'Đăng ký thất bại');
  }
};

export const registerComplete = async (token: string, userData: {
  name: string;
  role: 'student' | 'teacher';
  classId?: string;
}) => {
  try {
    const response = await axiosLotus.post('/api/auth/complete-registration', {
      token,
      ...userData,
    });
    
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message || 'Đã xảy ra lỗi trong quá trình đăng ký.');
  }
};

export const getUserProfile = async () => {
  try {
    const token = localStorage.getItem('access_token');
    if (!token) throw new Error('Chưa đăng nhập');

    const response = await axiosLotus.get('/api/auth/profile', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message || 'Lấy thông tin người dùng thất bại');
  }
};

export const logout = async () => {
  try {
    const token = localStorage.getItem('access_token');
    if (!token) throw new Error('Chưa đăng nhập');

    await axiosLotus.post('/api/auth/logout', {}, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    localStorage.removeItem('access_token');
  } catch (error: any) {
    throw new Error(error?.response?.data?.message || 'Đăng xuất thất bại');
  }
};