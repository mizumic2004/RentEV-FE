// AdminDashboard.tsx - Admin Overview Page

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Card, CardHeader, CardBody } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Spinner } from "../../components/ui/Spinner";
import "./AdminDashboard.css";

// Mock data - thay bằng API thực tế
interface DashboardStats {
  totalRevenue: number;
  totalRentals: number;
  activeVehicles: number;
  totalStaff: number;
  revenueGrowth: number;
  rentalGrowth: number;
}

interface RecentRental {
  id: string;
  customerName: string;
  vehicleName: string;
  status: string;
  amount: number;
  date: string;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentRentals, setRecentRentals] = useState<RecentRental[]>([]);
  const [loading, setLoading] = useState(true);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(price);
  };

  useEffect(() => {
    // Simulate API call
    const fetchData = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock stats
        setStats({
          totalRevenue: 125000000,
          totalRentals: 156,
          activeVehicles: 45,
          totalStaff: 12,
          revenueGrowth: 12.5,
          rentalGrowth: 8.3,
        });

        // Mock recent rentals
        setRecentRentals([
          { id: "R001", customerName: "Nguyễn Văn A", vehicleName: "VinFast VF7", status: "Completed", amount: 1500000, date: "2024-01-15" },
          { id: "R002", customerName: "Trần Thị B", vehicleName: "VinFast VF8", status: "Active", amount: 2000000, date: "2024-01-14" },
          { id: "R003", customerName: "Lê Văn C", vehicleName: "VinFast VF5", status: "Pending", amount: 800000, date: "2024-01-13" },
          { id: "R004", customerName: "Phạm Thị D", vehicleName: "VinFast VF9", status: "Completed", amount: 3500000, date: "2024-01-12" },
          { id: "R005", customerName: "Hoàng Văn E", vehicleName: "VinFast VF7", status: "Cancelled", amount: 1500000, date: "2024-01-11" },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "success" | "primary" | "warning" | "error"> = {
      Completed: "success",
      Active: "primary",
      Pending: "warning",
      Cancelled: "error",
    };
    const labels: Record<string, string> = {
      Completed: "Hoàn thành",
      Active: "Đang thuê",
      Pending: "Chờ xử lý",
      Cancelled: "Đã hủy",
    };
    return <Badge variant={variants[status] || "neutral"}>{labels[status] || status}</Badge>;
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <Spinner size="lg" />
        <p>Đang tải dữ liệu...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      {/* Page Header */}
      <div className="dashboard-page-header">
        <div>
          <h1 className="dashboard-page-title">Tổng quan</h1>
          <p className="dashboard-page-subtitle">Xin chào! Đây là tổng quan hoạt động hệ thống.</p>
        </div>
        <div className="quick-actions">
          <Link to="/dashboard/revenue">
            <Button variant="outline" size="sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Xuất báo cáo
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon primary">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="1" x2="12" y2="23"/>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
          </div>
          <div className="stat-content">
            <span className="stat-label">Doanh thu tháng này</span>
            <span className="stat-value">{formatPrice(stats?.totalRevenue || 0)}</span>
            {stats?.revenueGrowth && (
              <span className={`stat-change ${stats.revenueGrowth >= 0 ? "positive" : "negative"}`}>
                {stats.revenueGrowth >= 0 ? "↑" : "↓"} {Math.abs(stats.revenueGrowth)}% so với tháng trước
              </span>
            )}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon accent">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </div>
          <div className="stat-content">
            <span className="stat-label">Tổng đơn thuê</span>
            <span className="stat-value">{stats?.totalRentals || 0}</span>
            {stats?.rentalGrowth && (
              <span className={`stat-change ${stats.rentalGrowth >= 0 ? "positive" : "negative"}`}>
                {stats.rentalGrowth >= 0 ? "↑" : "↓"} {Math.abs(stats.rentalGrowth)}% so với tháng trước
              </span>
            )}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon success">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="1" y="3" width="15" height="13"/>
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
              <circle cx="5.5" cy="18.5" r="2.5"/>
              <circle cx="18.5" cy="18.5" r="2.5"/>
            </svg>
          </div>
          <div className="stat-content">
            <span className="stat-label">Xe đang hoạt động</span>
            <span className="stat-value">{stats?.activeVehicles || 0}</span>
            <span className="stat-change positive">Sẵn sàng phục vụ</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon warning">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </div>
          <div className="stat-content">
            <span className="stat-label">Nhân viên</span>
            <span className="stat-value">{stats?.totalStaff || 0}</span>
            <span className="stat-change positive">Đang hoạt động</span>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="dashboard-grid">
        {/* Recent Rentals */}
        <Card className="dashboard-card">
          <CardHeader>
            <div className="card-header-content">
              <h3>Đơn thuê gần đây</h3>
              <Link to="/dashboard/revenue">
                <Button variant="ghost" size="sm">Xem tất cả</Button>
              </Link>
            </div>
          </CardHeader>
          <CardBody>
            <div className="recent-rentals">
              {recentRentals.map((rental) => (
                <div key={rental.id} className="rental-item">
                  <div className="rental-info">
                    <span className="rental-customer">{rental.customerName}</span>
                    <span className="rental-vehicle">{rental.vehicleName}</span>
                  </div>
                  <div className="rental-meta">
                    {getStatusBadge(rental.status)}
                    <span className="rental-amount">{formatPrice(rental.amount)}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* Quick Links */}
        <Card className="dashboard-card">
          <CardHeader>
            <h3>Truy cập nhanh</h3>
          </CardHeader>
          <CardBody>
            <div className="quick-links">
              <Link to="/dashboard/staffs" className="quick-link">
                <div className="quick-link-icon primary">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <line x1="19" y1="8" x2="19" y2="14"/>
                    <line x1="22" y1="11" x2="16" y2="11"/>
                  </svg>
                </div>
                <div className="quick-link-text">
                  <span className="quick-link-title">Quản lý nhân viên</span>
                  <span className="quick-link-desc">Thêm, sửa, phân quyền</span>
                </div>
              </Link>

              <Link to="/dashboard/revenue" className="quick-link">
                <div className="quick-link-icon accent">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="20" x2="18" y2="10"/>
                    <line x1="12" y1="20" x2="12" y2="4"/>
                    <line x1="6" y1="20" x2="6" y2="14"/>
                  </svg>
                </div>
                <div className="quick-link-text">
                  <span className="quick-link-title">Báo cáo doanh thu</span>
                  <span className="quick-link-desc">Thống kê chi tiết</span>
                </div>
              </Link>

              <Link to="/dashboard/penalties" className="quick-link">
                <div className="quick-link-icon warning">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                </div>
                <div className="quick-link-text">
                  <span className="quick-link-title">Bảng giá phạt</span>
                  <span className="quick-link-desc">Cấu hình mức phạt</span>
                </div>
              </Link>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
