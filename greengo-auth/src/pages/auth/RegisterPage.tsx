import { Link } from "react-router-dom";
import AuthForm from "../../components/AuthForm";
import "./AuthPage.css";

export default function RegisterPage() {
  return (
    <div className="auth-page">
      {/* Left Side - Decorative */}
      <div className="auth-hero">
        <div className="auth-hero__bg">
          <div className="auth-hero__shapes">
            <div className="shape shape--1"></div>
            <div className="shape shape--2"></div>
            <div className="shape shape--3"></div>
          </div>
        </div>
        <div className="auth-hero__content">
          <Link to="/" className="auth-hero__logo">
            <img src="/images/logo.png" alt="GreenGo" />
            <span>GreenGo</span>
          </Link>
          <div className="auth-hero__text">
            <h1>Tham gia cùng chúng tôi!</h1>
            <p>Đăng ký để bắt đầu trải nghiệm thuê xe điện thông minh và tiết kiệm</p>
          </div>
          <div className="auth-hero__features">
            <div className="auth-hero__feature">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
              <span>100% Xe điện</span>
            </div>
            <div className="auth-hero__feature">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="23"/>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
              <span>Giá cả minh bạch</span>
            </div>
            <div className="auth-hero__feature">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>15+ Trạm cho thuê</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="auth-form-section">
        <div className="auth-form-container">
          <div className="auth-form-header">
            <h2>Tạo tài khoản</h2>
            <p>Điền thông tin để đăng ký tài khoản mới</p>
          </div>

          <AuthForm mode="register" />

          <div className="auth-form-footer">
            <p>
              Đã có tài khoản?{" "}
              <Link to="/login">Đăng nhập</Link>
            </p>
          </div>

          <div className="auth-form-legal">
            <Link to="/terms">Điều khoản</Link>
            <span>•</span>
            <Link to="/privacy">Bảo mật</Link>
            <span>•</span>
            <Link to="/support">Hỗ trợ</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
