import React from 'react';
import { Layout } from 'antd';
import './Header.css'; // Import file CSS

const { Header } = Layout;

interface HeaderProps {
  onOpenSidebar: () => void; // Hàm để mở sidebar (prop từ parent)
  className?: string; // Thêm prop className tùy chọn
}

const HeaderComponent: React.FC<HeaderProps> = ({className }) => {
  return (
    <Header className={className ? `${className} site-header` : 'site-header'}>
      <h1 className="header-title">To-Do List App</h1>
    </Header>
  );
};

export default HeaderComponent;