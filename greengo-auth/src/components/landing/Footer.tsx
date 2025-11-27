// Footer Component - New Design
import { type FormEvent, useState } from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: Implement newsletter subscription
    console.log("Newsletter subscription:", email);
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container">
        {/* Main Grid */}
        <div className="footer__grid">
          {/* Brand Column */}
          <div className="footer__brand">
            <div className="footer__logo">
              <img src="/images/logo.png" alt="GreenGo Logo" style={{ height: "40px", width: "auto" }} />
              <span className="footer__logo-text">GreenGo</span>
            </div>
            <p className="footer__tagline">
              Nền tảng thuê xe điện hàng đầu Việt Nam. Thuê xe dễ dàng, giá cả minh bạch, bảo vệ môi trường xanh.
            </p>
            <div className="footer__social">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="YouTube">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="white"/>
                </svg>
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="TikTok">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="footer__column">
            <h4>Về chúng tôi</h4>
            <ul className="footer__links">
              <li><Link to="/about">Giới thiệu</Link></li>
              <li><Link to="/about">Tầm nhìn & Sứ mệnh</Link></li>
              <li><Link to="/about">Đội ngũ</Link></li>
              <li><a href="#">Tuyển dụng</a></li>
            </ul>
          </div>

          <div className="footer__column">
            <h4>Dịch vụ</h4>
            <ul className="footer__links">
              <li><Link to="/">Thuê xe điện</Link></li>
              <li><Link to="/pricing">Bảng giá</Link></li>
              <li><a href="#">Trạm sạc đối tác</a></li>
              <li><a href="#">Giao xe tận nơi</a></li>
            </ul>
          </div>

          <div className="footer__column">
            <h4>Hỗ trợ</h4>
            <ul className="footer__links">
              <li><a href="#">Câu hỏi thường gặp</a></li>
              <li><a href="#">Hướng dẫn thuê xe</a></li>
              <li><a href="#">Chính sách hoàn hủy</a></li>
              <li><a href="mailto:support@greengo.vn">Liên hệ hỗ trợ</a></li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="footer__newsletter">
          <h4>Đăng ký nhận tin</h4>
          <p>Nhận thông báo về ưu đãi mới và cập nhật dịch vụ</p>
          {subscribed ? (
            <div style={{ 
              padding: "var(--space-3) var(--space-4)", 
              background: "var(--color-success-light)", 
              borderRadius: "var(--radius-lg)",
              color: "#065f46",
              fontWeight: "var(--font-medium)"
            }}>
              ✓ Đăng ký thành công! Cảm ơn bạn.
            </div>
          ) : (
            <form className="footer__newsletter-form" onSubmit={handleSubmit}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Nhập email của bạn"
                required
                className="footer__newsletter-input"
              />
              <button type="submit" className="btn btn--primary">
                Đăng ký
              </button>
            </form>
          )}
        </div>

        {/* Bottom */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © {currentYear} GreenGo. All rights reserved.
          </p>
          <div className="footer__legal">
            <a href="#">Điều khoản sử dụng</a>
            <a href="#">Chính sách bảo mật</a>
            <a href="#">Cookie</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
