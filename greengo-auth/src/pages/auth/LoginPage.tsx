import { Link } from "react-router-dom";
import AuthForm from "../../components/AuthForm";
import "./AuthPage.css";

export default function LoginPage() {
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
            <h1>Chào mừng trở lại!</h1>
            <p>Đăng nhập để tiếp tục hành trình xanh của bạn cùng GreenGo</p>
          </div>
          <div className="auth-hero__features">
            <div className="auth-hero__feature">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22,4 12,14.01 9,11.01"/>
              </svg>
              <span>Thuê xe nhanh chóng</span>
            </div>
            <div className="auth-hero__feature">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              <span>An toàn & Bảo mật</span>
            </div>
            <div className="auth-hero__feature">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 6v6l4 2"/>
              </svg>
              <span>Hỗ trợ 24/7</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="auth-form-section">
        <div className="auth-form-container">
          <div className="auth-form-header">
            <h2>Đăng nhập</h2>
            <p>Nhập thông tin để truy cập tài khoản của bạn</p>
          </div>

          <AuthForm mode="login" />

          <div className="auth-form-footer">
            <p>
              Chưa có tài khoản?{" "}
              <Link to="/register">Đăng ký miễn phí</Link>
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
