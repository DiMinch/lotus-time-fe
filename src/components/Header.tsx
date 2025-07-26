import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const Header: React.FC = () => {
  return (
    <header className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <div className="container mx-auto flex justify-between items-center">
          <img src={logo} alt="Logo" className="h-10 w-auto mr-3" />
          <h1 className="text-2xl font-bold">Lotus Time</h1>
        </div>
        <nav>
          <Link to="/" className="text-lg text-white hover:text-gray-300 mx-2">
            Trang Chủ
          </Link>
          <Link
            to="/login"
            className="text-lg text-white hover:text-gray-300 mx-2"
          >
            Đăng Nhập
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
