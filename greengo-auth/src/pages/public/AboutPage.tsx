// AboutPage.tsx - Modern Design
import { Link } from "react-router-dom";
import "./AboutPage.css";

export default function AboutPage() {
  const stats = [
    { value: "10,000+", label: "Khách hàng tin dùng" },
    { value: "50+", label: "Xe điện hiện đại" },
    { value: "15+", label: "Trạm cho thuê" },
    { value: "99%", label: "Đánh giá hài lòng" },
  ];

  const values = [
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      ),
      title: "An toàn",
      description: "Xe được bảo dưỡng định kỳ, bảo hiểm toàn diện cho mọi chuyến đi"
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 6v6l4 2"/>
        </svg>
      ),
      title: "Tiện lợi",
      description: "Đặt xe online, nhận xe nhanh chóng tại trạm gần nhất"
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
          <polyline points="3.27,6.96 12,12.01 20.73,6.96"/>
          <line x1="12" y1="22.08" x2="12" y2="12"/>
        </svg>
      ),
      title: "Minh bạch",
      description: "Giá cả rõ ràng, không phát sinh chi phí ẩn"
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      ),
      title: "Hỗ trợ 24/7",
      description: "Đội ngũ chăm sóc khách hàng luôn sẵn sàng hỗ trợ bạn"
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Chọn xe & thời gian",
      description: "Tìm kiếm và chọn xe phù hợp với nhu cầu của bạn"
    },
    {
      number: "02",
      title: "Đặt cọc online",
      description: "Thanh toán nhanh chóng qua PayOS, VNPay hoặc chuyển khoản"
    },
    {
      number: "03",
      title: "Nhận xe tại trạm",
      description: "Đến trạm nhận xe với CCCD và bằng lái hợp lệ"
    },
    {
      number: "04",
      title: "Trả xe & hoàn cọc",
      description: "Trả xe đúng hẹn và nhận lại tiền cọc nhanh chóng"
    },
  ];

  const team = [
    { name: "Nguyễn Văn A", role: "CEO & Founder", image: "/images/team-1.jpg" },
    { name: "Trần Thị B", role: "CTO", image: "/images/team-2.jpg" },
    { name: "Lê Văn C", role: "Operations Manager", image: "/images/team-3.jpg" },
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <img src="/about-hero.jpg" alt="GreenGo Hero" className="about-hero__image" />
        <div className="about-hero__overlay"></div>
        <div className="about-hero__content">
          <h1 className="about-hero__title">GreenGo</h1>
          <h2 className="about-hero__subtitle-main">Hành trình xanh,</h2>
          <h2 className="about-hero__subtitle-main">Khởi đầu từ một cú chạm</h2>
        </div>
      </section>

      {/* Stats Section */}
      <section className="about-stats">
        <div className="about-stats__container">
          {stats.map((stat, index) => (
            <div key={index} className="about-stat">
              <span className="about-stat__value">{stat.value}</span>
              <span className="about-stat__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Story Section */}
      <section id="story" className="about-story">
        <div className="about-story__container">
          <div className="about-story__content">
            <span className="section-badge">Câu chuyện của chúng tôi</span>
            <h2 className="section-title">Từ ý tưởng đến hiện thực</h2>
            <p>
              GreenGo ra đời từ niềm tin rằng việc di chuyển không chỉ là đi từ điểm A đến điểm B, 
              mà còn là cách mỗi người góp phần bảo vệ môi trường.
            </p>
            <p>
              Bắt đầu với chỉ 5 chiếc xe điện vào năm 2023, chúng tôi đã nhanh chóng phát triển 
              thành mạng lưới cho thuê xe điện lớn nhất khu vực với hơn 50 xe hiện đại 
              và 15 trạm cho thuê trên toàn thành phố.
            </p>
            <p>
              Mỗi chuyến đi của bạn cùng GreenGo không chỉ là sự tiện lợi, mà còn là đóng góp 
              tích cực cho một tương lai xanh hơn.
            </p>
          </div>
          <div className="about-story__image">
            <img src="/promo-eco-friend.jpg" alt="GreenGo Story" />
            <div className="about-story__image-badge">
              <span className="badge-year">2023</span>
              <span className="badge-text">Thành lập</span>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="about-values">
        <div className="about-values__container">
          <div className="about-values__header">
            <span className="section-badge">Giá trị cốt lõi</span>
            <h2 className="section-title">Tại sao chọn GreenGo?</h2>
            <p className="section-subtitle">
              Chúng tôi cam kết mang đến trải nghiệm thuê xe tốt nhất cho bạn
            </p>
          </div>
          <div className="about-values__grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-card__icon">{value.icon}</div>
                <h3 className="value-card__title">{value.title}</h3>
                <p className="value-card__desc">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works Section */}
      <section className="about-steps">
        <div className="about-steps__container">
          <div className="about-steps__header">
            <span className="section-badge">Quy trình</span>
            <h2 className="section-title">Thuê xe dễ dàng trong 4 bước</h2>
          </div>
          <div className="about-steps__grid">
            {steps.map((step, index) => (
              <div key={index} className="step-card">
                <span className="step-card__number">{step.number}</span>
                <h3 className="step-card__title">{step.title}</h3>
                <p className="step-card__desc">{step.description}</p>
                {index < steps.length - 1 && (
                  <div className="step-card__arrow">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="about-cta__container">
          <h2>Sẵn sàng trải nghiệm?</h2>
          <p>Đăng ký ngay hôm nay và nhận ưu đãi 20% cho chuyến đi đầu tiên</p>
          <div className="about-cta__actions">
            <Link to="/register" className="btn btn--white btn--lg">
              Đăng ký miễn phí
            </Link>
            <Link to="/pricing" className="btn btn--outline-white btn--lg">
              Xem bảng giá
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
