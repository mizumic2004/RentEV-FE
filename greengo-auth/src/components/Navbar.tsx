// Navbar Component - New Design
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Avatar } from "./ui/Avatar";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar__container">
        {/* Brand / Logo */}
        <Link to="/" className="navbar__brand" onClick={closeMobileMenu}>
          <img 
            src="/images/logo.png" 
            alt="GreenGo Logo" 
            className="navbar__logo"
          />
          <span className="navbar__brand-text">GreenGo</span>
        </Link>

        {/* Navigation Links */}
        <nav className="navbar__nav">
          <NavLink 
            to="/" 
            className={({ isActive }) => `navbar__link ${isActive ? "navbar__link--active" : ""}`}
          >
            Trang chủ
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => `navbar__link ${isActive ? "navbar__link--active" : ""}`}
          >
            Giới thiệu
          </NavLink>
          <NavLink 
            to="/pricing" 
            className={({ isActive }) => `navbar__link ${isActive ? "navbar__link--active" : ""}`}
          >
            Bảng giá
          </NavLink>
          
          {/* Only show when logged in */}
          {user && (
            <NavLink 
              to="/profile" 
              className={({ isActive }) => `navbar__link ${isActive ? "navbar__link--active" : ""}`}
            >
              Hồ sơ
            </NavLink>
          )}
          
          {/* Dashboard link for Admin/Staff */}
          {user && (user.role === "ADMIN" || user.role === "STAFF") && (
            <NavLink 
              to="/dashboard" 
              className={({ isActive }) => `navbar__link ${isActive ? "navbar__link--active" : ""}`}
            >
              Quản lý
            </NavLink>
          )}
        </nav>

        {/* Actions */}
        <div className="navbar__actions">
          {user ? (
            <>
              <div className="navbar__user">
                <Avatar 
                  src={user.avatar} 
                  name={user.fullName || user.email} 
                  size="sm" 
                />
                <span className="navbar__user-name">
                  {user.fullName || user.email}
                </span>
              </div>
              <button onClick={logout} className="btn btn--ghost btn--sm">
                Đăng xuất
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn--ghost btn--sm">
                Đăng nhập
              </Link>
              <Link to="/register" className="btn btn--primary btn--sm">
                Đăng ký
              </Link>
            </>
          )}
          
          {/* Mobile Menu Toggle */}
          <button 
            className="navbar__toggle" 
            onClick={toggleMobileMenu}
            aria-label="Menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12h18M3 6h18M3 18h18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <nav className={`navbar__mobile ${isMobileMenuOpen ? "is-open" : ""}`}>
        <NavLink 
          to="/" 
          className="navbar__mobile-link"
          onClick={closeMobileMenu}
        >
          Trang chủ
        </NavLink>
        <NavLink 
          to="/about" 
          className="navbar__mobile-link"
          onClick={closeMobileMenu}
        >
          Giới thiệu
        </NavLink>
        <NavLink 
          to="/pricing" 
          className="navbar__mobile-link"
          onClick={closeMobileMenu}
        >
          Bảng giá
        </NavLink>
        
        {user && (
          <NavLink 
            to="/profile" 
            className="navbar__mobile-link"
            onClick={closeMobileMenu}
          >
            Hồ sơ
          </NavLink>
        )}
        
        {user && (user.role === "ADMIN" || user.role === "STAFF") && (
          <NavLink 
            to="/dashboard" 
            className="navbar__mobile-link"
            onClick={closeMobileMenu}
          >
            Quản lý
          </NavLink>
        )}

        <div style={{ padding: "var(--space-4)", borderTop: "1px solid var(--color-neutral-100)", marginTop: "var(--space-4)" }}>
          {user ? (
            <button 
              onClick={() => { logout(); closeMobileMenu(); }} 
              className="btn btn--outline btn--block"
            >
              Đăng xuất
            </button>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
              <Link to="/login" className="btn btn--outline btn--block" onClick={closeMobileMenu}>
                Đăng nhập
              </Link>
              <Link to="/register" className="btn btn--primary btn--block" onClick={closeMobileMenu}>
                Đăng ký
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
