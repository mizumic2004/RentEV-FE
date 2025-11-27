// File: src/components/layouts/AdminLayout.tsx - Modern Dashboard Layout

import { useState } from "react";
import { Outlet, Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Avatar } from "../ui/Avatar";
import "./AdminLayout.css"; 

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const homeLink = user?.role === "ADMIN" ? "/dashboard/overview" : "/dashboard/checkin";

  // Get current page title
  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes("overview")) return "Tổng quan";
    if (path.includes("checkin")) return "Giao nhận xe";
    if (path.includes("vehicles")) return "Quản lý xe";
    if (path.includes("stations")) return "Quản lý trạm";
    if (path.includes("users")) return "Quản lý khách hàng";
    if (path.includes("staffs")) return "Quản lý nhân viên";
    if (path.includes("revenue")) return "Báo cáo doanh thu";
    if (path.includes("penalties")) return "Bảng giá phạt";
    return "Dashboard";
  };

  return (
    <div className="dashboard-layout">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="dashboard-overlay" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <Link to={homeLink} className="sidebar-brand">
            <div className="sidebar-brand-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
            </div>
            <span className="sidebar-brand-text">GreenGo</span>
          </Link>
          <button 
            className="sidebar-close"
            onClick={() => setSidebarOpen(false)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        
        <nav className="sidebar-nav">
          <div className="nav-section">
            <span className="nav-section-title">Menu chính</span>
            <NavLink to={homeLink} end className="nav-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7"/>
                <rect x="14" y="3" width="7" height="7"/>
                <rect x="14" y="14" width="7" height="7"/>
                <rect x="3" y="14" width="7" height="7"/>
              </svg>
              <span>Tổng quan</span>
            </NavLink>

            {user?.role === "STAFF" && (
              <>
                <NavLink to="/dashboard/checkin" className="nav-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 11l3 3L22 4"/>
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
                  </svg>
                  <span>Giao nhận xe</span>
                </NavLink>
                <NavLink to="/dashboard/vehicles" className="nav-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="1" y="3" width="15" height="13"/>
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                    <circle cx="5.5" cy="18.5" r="2.5"/>
                    <circle cx="18.5" cy="18.5" r="2.5"/>
                  </svg>
                  <span>Quản lý xe</span>
                </NavLink>
                <NavLink to="/dashboard/users" className="nav-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                  <span>Quản lý khách hàng</span>
                </NavLink>
              </>
            )}

            {user?.role === "ADMIN" && (
              <>
                <NavLink to="/dashboard/staffs" className="nav-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <line x1="19" y1="8" x2="19" y2="14"/>
                    <line x1="22" y1="11" x2="16" y2="11"/>
                  </svg>
                  <span>Quản lý nhân viên</span>
                </NavLink>
                <NavLink to="/dashboard/revenue" className="nav-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="1" x2="12" y2="23"/>
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                  </svg>
                  <span>Báo cáo doanh thu</span>
                </NavLink>
                <NavLink to="/dashboard/penalties" className="nav-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                  <span>Bảng giá phạt</span>
                </NavLink>
              </>
            )}
          </div>
        </nav>
        
        {/* User Profile */}
        <div className="sidebar-footer">
          <div className="sidebar-user">
            <Avatar 
              name={user?.fullName || user?.email || "User"} 
              size="sm"
            />
            <div className="sidebar-user-info">
              <span className="sidebar-user-name">{user?.fullName || "User"}</span>
              <span className="sidebar-user-role">{user?.role === "ADMIN" ? "Quản trị viên" : "Nhân viên"}</span>
            </div>
          </div>
          <button onClick={logout} className="sidebar-logout">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            <span>Đăng xuất</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="dashboard-main">
        {/* Top Header */}
        <header className="dashboard-header">
          <div className="header-left">
            <button 
              className="header-menu-btn"
              onClick={() => setSidebarOpen(true)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>
            <h1 className="header-title">{getPageTitle()}</h1>
          </div>
          
          <div className="header-right">
            {/* Notifications */}
            <button className="header-icon-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
              <span className="notification-dot"></span>
            </button>
            
            {/* User */}
            <div className="header-user">
              <Avatar 
                name={user?.fullName || user?.email || "User"} 
                size="sm"
              />
              <span className="header-user-name">{user?.fullName?.split(" ").pop() || "User"}</span>
            </div>
          </div>
        </header>
        
        {/* Page Content */}
        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
