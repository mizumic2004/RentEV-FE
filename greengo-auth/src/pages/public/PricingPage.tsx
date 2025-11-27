// PricingPage.tsx - Modern Pricing Page
import { useState } from "react";
import { Link } from "react-router-dom";
import "./PricingPage.css";

type BillingCycle = "day" | "week" | "month";

interface PricingPlan {
  id: string;
  name: string;
  description: string;
  pricePerDay: number;
  pricePerWeek: number;
  pricePerMonth: number;
  features: string[];
  popular?: boolean;
  vehicleType: string;
}

const pricingPlans: PricingPlan[] = [
  {
    id: "basic",
    name: "Cơ bản",
    description: "Xe điện mini, phù hợp di chuyển nội thành",
    vehicleType: "VinFast VF5",
    pricePerDay: 500000,
    pricePerWeek: 3000000,
    pricePerMonth: 10000000,
    features: [
      "Phạm vi 200km/lần sạc",
      "Bảo hiểm cơ bản",
      "Hỗ trợ cứu hộ 24/7",
      "Miễn phí 100km/ngày",
      "Hỗ trợ đỗ xe miễn phí",
    ],
  },
  {
    id: "standard",
    name: "Tiêu chuẩn",
    description: "Xe điện 5 chỗ, phù hợp gia đình nhỏ",
    vehicleType: "VinFast VF7",
    pricePerDay: 800000,
    pricePerWeek: 5000000,
    pricePerMonth: 18000000,
    features: [
      "Phạm vi 350km/lần sạc",
      "Bảo hiểm toàn diện",
      "Hỗ trợ cứu hộ 24/7",
      "Miễn phí 150km/ngày",
      "Hệ thống ADAS an toàn",
      "Kết nối Bluetooth & Apple CarPlay",
    ],
    popular: true,
  },
  {
    id: "premium",
    name: "Cao cấp",
    description: "Xe điện 7 chỗ, sang trọng và rộng rãi",
    vehicleType: "VinFast VF8/VF9",
    pricePerDay: 1200000,
    pricePerWeek: 7500000,
    pricePerMonth: 28000000,
    features: [
      "Phạm vi 400km+/lần sạc",
      "Bảo hiểm VIP toàn diện",
      "Hỗ trợ cứu hộ ưu tiên 24/7",
      "Miễn phí 200km/ngày",
      "Hệ thống ADAS cao cấp",
      "Nội thất da cao cấp",
      "Giao xe tận nơi miễn phí",
    ],
  },
];

const faqs = [
  {
    question: "Tôi cần giấy tờ gì để thuê xe?",
    answer: "Bạn cần chuẩn bị CCCD/CMND còn hiệu lực và Giấy phép lái xe (bằng B2 trở lên). Đối với người nước ngoài, cần có Hộ chiếu và Giấy phép lái xe quốc tế (IDP)."
  },
  {
    question: "Tiền cọc được tính như thế nào?",
    answer: "Tiền cọc bằng 30% tổng tiền thuê xe. Cọc sẽ được hoàn lại sau khi trả xe và trừ các khoản phí phạt nếu có (trả trễ, hư hỏng, mất phụ kiện...)."
  },
  {
    question: "Tôi có thể hủy đơn thuê không?",
    answer: "Có thể hủy miễn phí trước 24 giờ nhận xe. Hủy trong vòng 24 giờ sẽ bị tính 50% tiền cọc. Không hoàn cọc nếu hủy sau khi đã nhận xe."
  },
  {
    question: "Nếu xe hết pin giữa đường thì sao?",
    answer: "Bạn có thể sạc xe tại bất kỳ trạm sạc VinFast nào. Chi phí sạc do bạn tự thanh toán. Nếu cần hỗ trợ, gọi hotline 24/7 để được cứu hộ."
  },
  {
    question: "Có giới hạn số km chạy không?",
    answer: "Mỗi gói có số km miễn phí/ngày khác nhau. Vượt quá sẽ tính phí 5.000đ/km. Không giới hạn tổng số km trong thời gian thuê."
  },
];

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("day");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN").format(price) + "đ";
  };

  const getPrice = (plan: PricingPlan) => {
    switch (billingCycle) {
      case "day": return plan.pricePerDay;
      case "week": return plan.pricePerWeek;
      case "month": return plan.pricePerMonth;
    }
  };

  const getSavings = (plan: PricingPlan) => {
    const dailyEquivalent = plan.pricePerDay * (billingCycle === "week" ? 7 : billingCycle === "month" ? 30 : 1);
    const actual = getPrice(plan);
    const savings = ((dailyEquivalent - actual) / dailyEquivalent) * 100;
    return savings > 0 ? Math.round(savings) : 0;
  };

  const cycleLabel = {
    day: "/ngày",
    week: "/tuần",
    month: "/tháng",
  };

  return (
    <div className="pricing-page">
      {/* Hero Section */}
      <section className="pricing-hero">
        <div className="pricing-hero__content">
          <span className="pricing-hero__badge">Bảng giá</span>
          <h1 className="pricing-hero__title">
            Giá cả minh bạch,<br />
            <span className="text-gradient">Không chi phí ẩn</span>
          </h1>
          <p className="pricing-hero__subtitle">
            Chọn gói thuê xe phù hợp với nhu cầu của bạn. 
            Thuê càng lâu, tiết kiệm càng nhiều.
          </p>

          {/* Billing Toggle */}
          <div className="pricing-toggle">
            <button
              className={`pricing-toggle__btn ${billingCycle === "day" ? "active" : ""}`}
              onClick={() => setBillingCycle("day")}
            >
              Theo ngày
            </button>
            <button
              className={`pricing-toggle__btn ${billingCycle === "week" ? "active" : ""}`}
              onClick={() => setBillingCycle("week")}
            >
              Theo tuần
              <span className="pricing-toggle__badge">-14%</span>
            </button>
            <button
              className={`pricing-toggle__btn ${billingCycle === "month" ? "active" : ""}`}
              onClick={() => setBillingCycle("month")}
            >
              Theo tháng
              <span className="pricing-toggle__badge">-33%</span>
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pricing-cards">
        <div className="pricing-cards__container">
          {pricingPlans.map((plan) => (
            <div 
              key={plan.id} 
              className={`pricing-card ${plan.popular ? "pricing-card--popular" : ""}`}
            >
              {plan.popular && (
                <div className="pricing-card__ribbon">Phổ biến nhất</div>
              )}
              
              <div className="pricing-card__header">
                <h3 className="pricing-card__name">{plan.name}</h3>
                <p className="pricing-card__desc">{plan.description}</p>
                <span className="pricing-card__vehicle">{plan.vehicleType}</span>
              </div>

              <div className="pricing-card__price">
                <span className="pricing-card__amount">{formatPrice(getPrice(plan))}</span>
                <span className="pricing-card__period">{cycleLabel[billingCycle]}</span>
                {getSavings(plan) > 0 && (
                  <span className="pricing-card__savings">Tiết kiệm {getSavings(plan)}%</span>
                )}
              </div>

              <ul className="pricing-card__features">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                      <polyline points="22,4 12,14.01 9,11.01"/>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link 
                to="/" 
                className={`pricing-card__cta ${plan.popular ? "btn--primary" : "btn--outline"}`}
              >
                Thuê ngay
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Features Comparison */}
      <section className="pricing-compare">
        <div className="pricing-compare__container">
          <h2 className="section-title">So sánh các gói</h2>
          <div className="pricing-table">
            <div className="pricing-table__header">
              <div className="pricing-table__cell">Tính năng</div>
              {pricingPlans.map((plan) => (
                <div key={plan.id} className="pricing-table__cell">{plan.name}</div>
              ))}
            </div>
            <div className="pricing-table__row">
              <div className="pricing-table__cell">Phạm vi xe</div>
              <div className="pricing-table__cell">200km</div>
              <div className="pricing-table__cell">350km</div>
              <div className="pricing-table__cell">400km+</div>
            </div>
            <div className="pricing-table__row">
              <div className="pricing-table__cell">Km miễn phí/ngày</div>
              <div className="pricing-table__cell">100km</div>
              <div className="pricing-table__cell">150km</div>
              <div className="pricing-table__cell">200km</div>
            </div>
            <div className="pricing-table__row">
              <div className="pricing-table__cell">Bảo hiểm</div>
              <div className="pricing-table__cell">Cơ bản</div>
              <div className="pricing-table__cell">Toàn diện</div>
              <div className="pricing-table__cell">VIP</div>
            </div>
            <div className="pricing-table__row">
              <div className="pricing-table__cell">Giao xe tận nơi</div>
              <div className="pricing-table__cell">—</div>
              <div className="pricing-table__cell">+200k</div>
              <div className="pricing-table__cell">Miễn phí</div>
            </div>
            <div className="pricing-table__row">
              <div className="pricing-table__cell">Hệ thống ADAS</div>
              <div className="pricing-table__cell">—</div>
              <div className="pricing-table__cell">✓</div>
              <div className="pricing-table__cell">✓ Cao cấp</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="pricing-faq">
        <div className="pricing-faq__container">
          <div className="pricing-faq__header">
            <span className="section-badge">FAQ</span>
            <h2 className="section-title">Câu hỏi thường gặp</h2>
          </div>
          <div className="pricing-faq__list">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item ${openFaq === index ? "faq-item--open" : ""}`}
              >
                <button 
                  className="faq-item__question"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span>{faq.question}</span>
                  <svg 
                    width="24" 
                    height="24" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2"
                    className="faq-item__icon"
                  >
                    <polyline points="6,9 12,15 18,9"/>
                  </svg>
                </button>
                <div className="faq-item__answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pricing-cta">
        <div className="pricing-cta__container">
          <h2>Bắt đầu hành trình xanh ngay hôm nay</h2>
          <p>Đăng ký tài khoản miễn phí và nhận ưu đãi giảm 20% cho chuyến đi đầu tiên</p>
          <div className="pricing-cta__actions">
            <Link to="/register" className="btn btn--white btn--lg">
              Đăng ký miễn phí
            </Link>
            <Link to="/about" className="btn btn--outline-white btn--lg">
              Tìm hiểu thêm
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
