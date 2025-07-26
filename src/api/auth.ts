export const login = async (email: string, password: string) => {
  const response = await fetch('http://your-backend-api-url/api/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw new Error('Đăng nhập thất bại');
  }

  return await response.json(); // Trả về dữ liệu người dùng
};
