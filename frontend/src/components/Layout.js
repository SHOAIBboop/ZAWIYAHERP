import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Layout.css';
import {
    FaTachometerAlt,
    FaUsers,
    FaUserTie,
    FaDonate,
    FaFileInvoiceDollar,
    FaChartBar,
    FaComments,
    FaExclamationTriangle,
    FaFolder,
    FaCog,
    FaUserCircle,
    FaSignOutAlt
} from 'react-icons/fa';

const Sidebar = ({ isCollapsed }) => {
    const menuItems = [
        { to: '/dashboard', icon: <FaTachometerAlt />, text: 'Dashboard' },
        { to: '/staff', icon: <FaUserTie />, text: 'Staff Management' },
        { to: '/students', icon: <FaUsers />, text: 'Student Management' },
        { to: '/donors', icon: <FaDonate />, text: 'Donor Management' },
        { to: '/finance/income', icon: <FaFileInvoiceDollar />, text: 'Finance (Income)' },
        { to: '/finance/expense', icon: <FaFileInvoiceDollar />, text: 'Finance (Expense)' },
        { to: '/finance/reports', icon: <FaChartBar />, text: 'Reports' },
        { to: '/donations', icon: <FaDonate />, text: 'Donations' },
        { to: '/chat', icon: <FaComments />, text: 'Chat' },
        { to: '/complaints', icon: <FaExclamationTriangle />, text: 'Complaints' },
        { to: '/files', icon: <FaFolder />, text: 'Files' },
        { to: '/settings', icon: <FaCog />, text: 'Settings' },
    ];

    return (
        <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
            <ul>
                {menuItems.map(item => (
                    <li key={item.to}>
                        <Link to={item.to} title={isCollapsed ? item.text : ''}>
                            {item.icon}
                            {!isCollapsed && <span>{item.text}</span>}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

const TopBar = () => (
    <div className="top-bar">
        <div className="logo">Zawiyah</div>
        <div className="profile">
            <Link to="/profile"><FaUserCircle /></Link>
            <Link to="/logout"><FaSignOutAlt /></Link>
        </div>
    </div>
);

const Layout = ({ children }) => {
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="layout">
      <Sidebar isCollapsed={isSidebarCollapsed} />
      <main className="main-content">
        <TopBar />
        {children}
      </main>
    </div>
  );
};

export default Layout;
