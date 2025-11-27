// HomePage - New Design with Design System
import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { getAvailableVehicles } from "../../services/vehicle";
import { getAllStations } from "../../services/station";
import { type IVehicle, type IStation } from "../../types";
import { Card, CardBody, CardImage } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Spinner, SkeletonCard } from "../../components/ui/Spinner";
import { Select } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";

// Extended vehicle type with station info
interface IVehicleWithStation extends IVehicle {
  stationName?: string;
  stationAddress?: string;
}

// Format price helper
const formatPrice = (price?: number) => {
  if (!price) return "Liên hệ";
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(price);
};

// Vehicle Card Component
function VehicleCard({ vehicle }: { vehicle: IVehicleWithStation }) {
  const getVehicleImage = (v: IVehicle) => {
    if (v.imageUrl) return v.imageUrl;
    const name = v.vehicleName.toLowerCase();
    if (name.includes("vf7")) return "/images/car-vf7.jpg";
    if (name.includes("vf3")) return "/images/car-vf3.jpg";
    if (name.includes("vf6")) return "/images/car-vf6.jpg";
    if (name.includes("vf e34") || name.includes("vf34")) return "/images/car-vf34.jpg";
    if (name.includes("ioniq")) return "/images/car-ioniq5.jpg";
    if (name.includes("ev6")) return "/images/car-ev6.jpg";
    if (name.includes("vf5")) return "/images/car-vf5.jpg";
    if (name.includes("vf9")) return "/images/car-vf9.jpg";
    if (name.includes("vf8")) return "/images/car-vf8.jpg";
    return "/images/car-vf7.jpg";
  };

  return (
    <Link to={`/vehicles/${vehicle.vehicleId}`} style={{ textDecoration: "none" }}>
      <Card className="vehicle-card">
        <div className="vehicle-card__image-wrapper">
          <CardImage
            src={getVehicleImage(vehicle)}
            alt={vehicle.vehicleName}
            onError={(e) => {
              (e.target as HTMLImageElement).src = "/images/car-vf7.jpg";
            }}
          />
          {vehicle.status === "Available" && (
            <Badge variant="success" className="vehicle-card__badge">Sẵn sàng</Badge>
          )}
        </div>
        <CardBody>
          <div className="vehicle-card__header">
            <h3 className="vehicle-card__title">{vehicle.vehicleName}</h3>
            {vehicle.vehicleType && (
              <Badge variant="neutral" size="sm">{vehicle.vehicleType}</Badge>
            )}
          </div>
          
          <div className="vehicle-card__specs">
            {vehicle.batteryCapacity && (
              <div className="vehicle-card__spec">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="1" y="6" width="18" height="12" rx="2" ry="2"/>
                  <line x1="23" y1="13" x2="23" y2="11"/>
                </svg>
                <span>{vehicle.batteryCapacity} kWh</span>
              </div>
            )}
            {vehicle.numberOfRenters !== undefined && (
              <div className="vehicle-card__spec">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
                <span>{vehicle.numberOfRenters} lượt thuê</span>
              </div>
            )}
          </div>

          {vehicle.stationName && (
            <div className="vehicle-card__location">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>{vehicle.stationName}</span>
            </div>
          )}

          <div className="vehicle-card__footer">
            <div className="vehicle-card__price">
              <span className="vehicle-card__price-value">{formatPrice(vehicle.pricePerDay)}</span>
              <span className="vehicle-card__price-unit">/ngày</span>
            </div>
            <Button variant="primary" size="sm">
              Thuê ngay
            </Button>
          </div>
        </CardBody>
      </Card>
    </Link>
  );
}

// Main HomePage Component
export default function HomePage() {
  const [vehicles, setVehicles] = useState<IVehicleWithStation[]>([]);
  const [allVehicles, setAllVehicles] = useState<IVehicleWithStation[]>([]);
  const [stations, setStations] = useState<IStation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filters
  const [selectedStationId, setSelectedStationId] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("");
  const [priceRange, setPriceRange] = useState<{ min: number; max: number }>({ min: 0, max: 10000000 });
  const [minPrice, setMinPrice] = useState<number | "">("");
  const [maxPrice, setMaxPrice] = useState<number | "">("");

  // Fetch stations
  useEffect(() => {
    const fetchStations = async () => {
      try {
        const data = await getAllStations();
        setStations(data);
      } catch (err) {
        console.error("Error loading stations:", err);
      }
    };
    fetchStations();
  }, []);

  // Fetch vehicles
  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        setLoading(true);
        const data = await getAvailableVehicles();
        
        const vehiclesWithStation: IVehicleWithStation[] = data.map(vehicle => {
          const station = stations.find(s => s.stationId === vehicle.stationId);
          return {
            ...vehicle,
            stationName: station?.stationName,
            stationAddress: station?.address
          };
        });
        
        setAllVehicles(vehiclesWithStation);
        setVehicles(vehiclesWithStation);
        
        // Calculate price range
        const prices = vehiclesWithStation
          .map(v => v.pricePerDay)
          .filter((p): p is number => p !== undefined && p > 0);
        
        if (prices.length > 0) {
          const min = Math.floor(Math.min(...prices) / 100000) * 100000;
          const max = Math.ceil(Math.max(...prices) / 100000) * 100000;
          setPriceRange({ min, max });
          setMinPrice(min);
          setMaxPrice(max);
        }
      } catch (err) {
        console.error("Error loading vehicles:", err);
        setError("Không thể tải danh sách xe. Vui lòng thử lại sau.");
      } finally {
        setLoading(false);
      }
    };
    fetchVehicles();
  }, [stations]);

  // Apply filters
  const applyFilters = useCallback(() => {
    if (allVehicles.length === 0) return;
    
    let filtered = [...allVehicles];
    
    // Filter by station
    if (selectedStationId) {
      filtered = filtered.filter(v => v.stationId === selectedStationId);
    }
    
    // Filter by price
    const currentMin = Number(minPrice) || priceRange.min;
    const currentMax = Number(maxPrice) || priceRange.max;
    filtered = filtered.filter(v => {
      if (v.pricePerDay === undefined) return false;
      return v.pricePerDay >= currentMin && v.pricePerDay <= currentMax;
    });
    
    // Sort
    if (sortBy === "price-asc") {
      filtered.sort((a, b) => (a.pricePerDay ?? 0) - (b.pricePerDay ?? 0));
    } else if (sortBy === "price-desc") {
      filtered.sort((a, b) => (b.pricePerDay ?? 0) - (a.pricePerDay ?? 0));
    } else if (sortBy === "popular") {
      filtered.sort((a, b) => (b.numberOfRenters ?? 0) - (a.numberOfRenters ?? 0));
    }
    
    setVehicles(filtered);
    setError(filtered.length === 0 ? "Không tìm thấy xe phù hợp với bộ lọc." : null);
  }, [allVehicles, selectedStationId, minPrice, maxPrice, priceRange, sortBy]);

  useEffect(() => {
    if (allVehicles.length > 0) {
      applyFilters();
    }
  }, [selectedStationId, minPrice, maxPrice, sortBy, applyFilters]);

  const handleReset = () => {
    setSelectedStationId("");
    setSortBy("");
    setMinPrice(priceRange.min);
    setMaxPrice(priceRange.max);
    setVehicles(allVehicles);
    setError(null);
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero home-hero">
        <div className="hero__container">
          <div className="hero__content animate-fade-in-up">
            <div className="hero__badge">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
              100% Xe điện thân thiện môi trường
            </div>
            <h1 className="hero__title">
              Thuê xe điện<br />
              <span style={{ color: "var(--color-accent-300)" }}>dễ dàng & tiện lợi</span>
            </h1>
            <p className="hero__subtitle">
              Khám phá bộ sưu tập xe điện cao cấp với giá cả minh bạch. 
              Giao xe tận nơi, hỗ trợ 24/7.
            </p>
            <div className="hero__actions">
              <Button variant="accent" size="xl" onClick={() => document.getElementById('vehicles')?.scrollIntoView({ behavior: 'smooth' })}>
                Xem xe ngay
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Button>
              <Link to="/about">
                <Button variant="outline" size="xl" style={{ borderColor: "rgba(255,255,255,0.3)", color: "white" }}>
                  Tìm hiểu thêm
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="hero__decoration">
          <div className="hero__circle hero__circle--1"></div>
          <div className="hero__circle hero__circle--2"></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-row">
            <div className="stat-item animate-fade-in-up delay-100">
              <span className="stat-item__value">500+</span>
              <span className="stat-item__label">Xe điện sẵn sàng</span>
            </div>
            <div className="stat-item animate-fade-in-up delay-200">
              <span className="stat-item__value">50+</span>
              <span className="stat-item__label">Trạm sạc đối tác</span>
            </div>
            <div className="stat-item animate-fade-in-up delay-300">
              <span className="stat-item__value">10K+</span>
              <span className="stat-item__label">Khách hàng tin dùng</span>
            </div>
            <div className="stat-item animate-fade-in-up delay-400">
              <span className="stat-item__value">4.9★</span>
              <span className="stat-item__label">Đánh giá trung bình</span>
            </div>
          </div>
        </div>
      </section>

      {/* Vehicles Section */}
      <section id="vehicles" className="section vehicles-section">
        <div className="container">
          <div className="section__header">
            <h2 className="section__title">Xe điện cho thuê</h2>
            <p className="section__subtitle">
              Khám phá bộ sưu tập xe điện đa dạng từ các thương hiệu hàng đầu
            </p>
          </div>

          {/* Filters */}
          <div className="filters-bar animate-fade-in">
            <div className="filters-bar__left">
              <div className="filter-group">
                <label className="filter-label">Địa điểm</label>
                <select 
                  className="form-input form-select"
                  value={selectedStationId}
                  onChange={(e) => setSelectedStationId(e.target.value)}
                >
                  <option value="">Tất cả địa điểm</option>
                  {stations.map(station => (
                    <option key={station.stationId} value={station.stationId}>
                      {station.stationName}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="filter-group">
                <label className="filter-label">Sắp xếp</label>
                <select 
                  className="form-input form-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="">Mặc định</option>
                  <option value="price-asc">Giá tăng dần</option>
                  <option value="price-desc">Giá giảm dần</option>
                  <option value="popular">Phổ biến nhất</option>
                </select>
              </div>

              <div className="filter-group filter-group--price">
                <label className="filter-label">Khoảng giá</label>
                <div className="price-inputs">
                  <input
                    type="number"
                    className="form-input"
                    placeholder="Từ"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value ? Number(e.target.value) : "")}
                  />
                  <span className="price-separator">-</span>
                  <input
                    type="number"
                    className="form-input"
                    placeholder="Đến"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value ? Number(e.target.value) : "")}
                  />
                </div>
              </div>
            </div>

            <div className="filters-bar__right">
              {(selectedStationId || sortBy || minPrice !== priceRange.min || maxPrice !== priceRange.max) && (
                <Button variant="ghost" onClick={handleReset}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
                    <path d="M3 3v5h5"/>
                  </svg>
                  Đặt lại
                </Button>
              )}
              <span className="results-count">
                {vehicles.length} xe
              </span>
            </div>
          </div>

          {/* Vehicle Grid */}
          {loading ? (
            <div className="vehicles-grid">
              {[...Array(6)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : error && vehicles.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="M21 21l-4.35-4.35"/>
                </svg>
              </div>
              <h3 className="empty-state__title">Không tìm thấy xe</h3>
              <p className="empty-state__description">{error}</p>
              <Button variant="primary" onClick={handleReset}>
                Xóa bộ lọc
              </Button>
            </div>
          ) : (
            <div className="vehicles-grid">
              {vehicles.map((vehicle) => (
                <VehicleCard key={vehicle.vehicleId} vehicle={vehicle} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="section section--gray features-section">
        <div className="container">
          <div className="section__header">
            <h2 className="section__title">Tại sao chọn GreenGo?</h2>
            <p className="section__subtitle">
              Chúng tôi cam kết mang đến trải nghiệm thuê xe tốt nhất
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card animate-fade-in-up delay-100">
              <div className="feature-card__icon feature-card__icon--primary">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <h3 className="feature-card__title">An toàn tuyệt đối</h3>
              <p className="feature-card__description">
                Xe được bảo dưỡng định kỳ, bảo hiểm toàn diện, hỗ trợ cứu hộ 24/7
              </p>
            </div>

            <div className="feature-card animate-fade-in-up delay-200">
              <div className="feature-card__icon feature-card__icon--secondary">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 6v6l4 2"/>
                </svg>
              </div>
              <h3 className="feature-card__title">Nhanh chóng & Tiện lợi</h3>
              <p className="feature-card__description">
                Đặt xe online chỉ trong 2 phút, giao xe tận nơi hoặc nhận tại trạm
              </p>
            </div>

            <div className="feature-card animate-fade-in-up delay-300">
              <div className="feature-card__icon feature-card__icon--accent">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5"/>
                  <path d="M2 12l10 5 10-5"/>
                </svg>
              </div>
              <h3 className="feature-card__title">Giá cả minh bạch</h3>
              <p className="feature-card__description">
                Không phí ẩn, giá thuê cố định, tiết kiệm hơn so với xe xăng truyền thống
              </p>
            </div>

            <div className="feature-card animate-fade-in-up delay-400">
              <div className="feature-card__icon" style={{ background: "var(--color-success-light)", color: "var(--color-success)" }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
                </svg>
              </div>
              <h3 className="feature-card__title">Bảo vệ môi trường</h3>
              <p className="feature-card__description">
                100% xe điện, không khí thải, góp phần xây dựng tương lai xanh
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Sẵn sàng trải nghiệm?</h2>
            <p className="cta-description">
              Đăng ký ngay hôm nay và nhận ưu đãi 20% cho lần thuê đầu tiên
            </p>
            <div className="cta-actions">
              <Link to="/register">
                <Button variant="accent" size="xl">
                  Đăng ký miễn phí
                </Button>
              </Link>
              <Link to="/pricing">
                <Button variant="white" size="xl">
                  Xem bảng giá
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        /* HomePage Specific Styles */
        .home-page {
          overflow-x: hidden;
        }

        /* Hero */
        .home-hero {
          min-height: 85vh;
          display: flex;
          align-items: center;
          position: relative;
        }

        .hero__decoration {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .hero__circle {
          position: absolute;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.05);
        }

        .hero__circle--1 {
          width: 600px;
          height: 600px;
          top: -200px;
          right: -200px;
        }

        .hero__circle--2 {
          width: 400px;
          height: 400px;
          bottom: -100px;
          left: -100px;
        }

        /* Stats Section */
        .stats-section {
          background: white;
          padding: var(--space-12) 0;
          margin-top: -60px;
          position: relative;
          z-index: 10;
          border-radius: var(--radius-2xl) var(--radius-2xl) 0 0;
        }

        .stats-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-8);
          text-align: center;
        }

        .stat-item__value {
          display: block;
          font-family: var(--font-heading);
          font-size: var(--text-4xl);
          font-weight: var(--font-extrabold);
          color: var(--color-primary-600);
          margin-bottom: var(--space-1);
        }

        .stat-item__label {
          font-size: var(--text-sm);
          color: var(--color-neutral-500);
        }

        /* Vehicles Section */
        .vehicles-section {
          background: white;
        }

        .filters-bar {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: var(--space-4);
          padding: var(--space-5);
          background: var(--color-neutral-50);
          border-radius: var(--radius-xl);
          margin-bottom: var(--space-8);
          flex-wrap: wrap;
        }

        .filters-bar__left {
          display: flex;
          gap: var(--space-4);
          flex-wrap: wrap;
          flex: 1;
        }

        .filters-bar__right {
          display: flex;
          align-items: center;
          gap: var(--space-4);
        }

        .filter-group {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
          min-width: 180px;
        }

        .filter-label {
          font-size: var(--text-xs);
          font-weight: var(--font-semibold);
          color: var(--color-neutral-600);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .filter-group--price .price-inputs {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }

        .filter-group--price .form-input {
          width: 120px;
        }

        .price-separator {
          color: var(--color-neutral-400);
        }

        .results-count {
          font-size: var(--text-sm);
          color: var(--color-neutral-500);
          font-weight: var(--font-medium);
        }

        .vehicles-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-6);
        }

        /* Vehicle Card */
        .vehicle-card {
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .vehicle-card__image-wrapper {
          position: relative;
          overflow: hidden;
        }

        .vehicle-card__image-wrapper .card__image {
          transition: transform var(--transition-slow);
        }

        .vehicle-card:hover .vehicle-card__image-wrapper .card__image {
          transform: scale(1.05);
        }

        .vehicle-card__badge {
          position: absolute;
          top: var(--space-3);
          left: var(--space-3);
        }

        .vehicle-card__header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: var(--space-2);
          margin-bottom: var(--space-3);
        }

        .vehicle-card__title {
          font-size: var(--text-lg);
          font-weight: var(--font-semibold);
          color: var(--color-neutral-900);
          margin: 0;
        }

        .vehicle-card__specs {
          display: flex;
          gap: var(--space-4);
          margin-bottom: var(--space-3);
        }

        .vehicle-card__spec {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          font-size: var(--text-sm);
          color: var(--color-neutral-500);
        }

        .vehicle-card__location {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-3);
          background: var(--color-primary-50);
          border-radius: var(--radius-md);
          font-size: var(--text-sm);
          color: var(--color-primary-700);
          margin-bottom: var(--space-4);
        }

        .vehicle-card__footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: auto;
          padding-top: var(--space-4);
          border-top: 1px solid var(--color-neutral-100);
        }

        .vehicle-card__price-value {
          font-size: var(--text-xl);
          font-weight: var(--font-bold);
          color: var(--color-primary-600);
        }

        .vehicle-card__price-unit {
          font-size: var(--text-sm);
          color: var(--color-neutral-500);
        }

        /* Features */
        .features-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-6);
        }

        .feature-card {
          background: white;
          padding: var(--space-6);
          border-radius: var(--radius-xl);
          text-align: center;
          border: 1px solid var(--color-neutral-200);
          transition: all var(--transition-base);
        }

        .feature-card:hover {
          box-shadow: var(--shadow-lg);
          transform: translateY(-4px);
        }

        .feature-card__icon {
          width: 64px;
          height: 64px;
          border-radius: var(--radius-xl);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto var(--space-4);
        }

        .feature-card__icon--primary {
          background: var(--color-primary-100);
          color: var(--color-primary-600);
        }

        .feature-card__icon--secondary {
          background: var(--color-secondary-100);
          color: var(--color-secondary-600);
        }

        .feature-card__icon--accent {
          background: var(--color-accent-100);
          color: var(--color-accent-600);
        }

        .feature-card__title {
          font-size: var(--text-lg);
          font-weight: var(--font-semibold);
          color: var(--color-neutral-900);
          margin-bottom: var(--space-2);
        }

        .feature-card__description {
          font-size: var(--text-sm);
          color: var(--color-neutral-500);
          line-height: var(--leading-relaxed);
          margin: 0;
        }

        /* CTA Section */
        .cta-section {
          background: linear-gradient(135deg, var(--color-primary-600), var(--color-secondary-600));
          padding: var(--space-16) 0;
          text-align: center;
        }

        .cta-title {
          font-size: var(--text-4xl);
          font-weight: var(--font-extrabold);
          color: white;
          margin-bottom: var(--space-4);
        }

        .cta-description {
          font-size: var(--text-xl);
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: var(--space-8);
        }

        .cta-actions {
          display: flex;
          gap: var(--space-4);
          justify-content: center;
          flex-wrap: wrap;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .stats-row {
            grid-template-columns: repeat(2, 1fr);
          }

          .vehicles-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .home-hero {
            min-height: 70vh;
          }

          .hero__title {
            font-size: var(--text-3xl);
          }

          .stats-section {
            margin-top: -40px;
            padding: var(--space-8) 0;
          }

          .stat-item__value {
            font-size: var(--text-2xl);
          }

          .filters-bar {
            flex-direction: column;
            align-items: stretch;
          }

          .filters-bar__left {
            flex-direction: column;
          }

          .filter-group {
            min-width: 100%;
          }

          .filter-group--price .form-input {
            width: 100%;
          }

          .vehicles-grid {
            grid-template-columns: 1fr;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }

          .cta-title {
            font-size: var(--text-2xl);
          }

          .cta-description {
            font-size: var(--text-base);
          }
        }

        @media (max-width: 480px) {
          .stats-row {
            grid-template-columns: 1fr 1fr;
            gap: var(--space-4);
          }

          .hero__actions {
            flex-direction: column;
            width: 100%;
          }

          .hero__actions .btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
