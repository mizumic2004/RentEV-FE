// File: src/pages/public/CheckoutPage.tsx - Updated with new Design System

import { useState, useEffect } from "react"; 
import { useLocation, useNavigate, Link } from "react-router-dom";
import { type IVehicle, type IRentalRequest, type IPaymentRequest, type IStation } from "../../types"; 
import { createRental } from "../../services/rental"; 
import { createPaymentRequest, confirmPayment } from "../../services/payment";
import { getAllStations } from "../../services/station";
import { useAuth } from "../../context/AuthContext";
import { getPenalties } from "../../services/penalty";
import { type IPenalty } from "../../types";
import { DatePicker, TimePicker, ConfigProvider } from "antd";
import type { Dayjs } from "dayjs";
import dayjs from "dayjs";
import "dayjs/locale/vi";
import locale from "antd/locale/vi_VN";
import { Card, CardHeader, CardBody } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Alert } from "../../components/ui/Alert";
import { Spinner } from "../../components/ui/Spinner";
import { Badge } from "../../components/ui/Badge";
import "./CheckoutPage.css";

export default function CheckoutPage() {
  const formatPrice = (price?: number | null) => {
    if (price == null || Number.isNaN(price)) return "Liên hệ";
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const location = useLocation();
  const navigate = useNavigate();
  const car = location.state?.car as IVehicle | null;

  // Configure dayjs locale
  dayjs.locale("vi");

  // States
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [startDateValue, setStartDateValue] = useState<Dayjs | null>(null);
  const [startTimeValue, setStartTimeValue] = useState<Dayjs | null>(null);
  const [endDateValue, setEndDateValue] = useState<Dayjs | null>(null);
  const [endTimeValue, setEndTimeValue] = useState<Dayjs | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stations, setStations] = useState<IStation[]>([]);
  const [pickupStationId, setPickupStationId] = useState<string>("");
  const [returnStationId, setReturnStationId] = useState<string>("");
  const [showPayOSDialog, setShowPayOSDialog] = useState<boolean>(false);
  const [penalties, setPenalties] = useState<IPenalty[]>([]);
  const [showPenaltyRates, setShowPenaltyRates] = useState<boolean>(false);
  const [paymentMethod, setPaymentMethod] = useState<"full" | "deposit_only">("full");

  // Fetch stations
  useEffect(() => {
    const fetchStations = async () => {
      try {
        const data = await getAllStations(); 
        setStations(data);
        if (data.length > 0) {
          setPickupStationId(data[0].stationId);
          setReturnStationId(data[0].stationId);
        }
      } catch (err) {
        setError("Không thể tải danh sách trạm. Vui lòng thử lại.");
      }
    };
    fetchStations();
  }, []);

  // Fetch penalties
  useEffect(() => {
    const fetchPenalties = async () => {
      try {
        const data = await getPenalties();
        setPenalties(data);
      } catch (err) {
        console.error("Error loading penalties:", err);
      }
    };
    fetchPenalties();
  }, []); 

  // Time helpers
  const roundUpToNearest30Min = (date: Dayjs): Dayjs => {
    const minutes = date.minute();
    const roundedMinutes = Math.ceil(minutes / 30) * 30;
    if (roundedMinutes >= 60) {
      return date.add(1, "hour").minute(0);
    }
    return date.minute(roundedMinutes).second(0).millisecond(0);
  };

  // Initialize dates
  useEffect(() => {
    if (!startDateValue) {
      const today = dayjs();
      const roundedTime = roundUpToNearest30Min(today);
      if (roundedTime.hour() > 22 || (roundedTime.hour() === 22 && roundedTime.minute() > 30)) {
        const tomorrow = today.add(1, "day").hour(8).minute(0).second(0).millisecond(0);
        setStartDateValue(tomorrow);
        setStartTimeValue(tomorrow);
      } else {
        setStartDateValue(today);
        setStartTimeValue(roundedTime.hour() < 8 ? today.hour(8).minute(0) : roundedTime);
      }
    }
  }, []);

  // Update startDate string
  useEffect(() => {
    if (startDateValue && startTimeValue) {
      const combined = startDateValue
        .hour(startTimeValue.hour())
        .minute(startTimeValue.minute())
        .second(0)
        .millisecond(0);
      setStartDate(combined.toISOString());
      
      const minEnd = combined.add(24, "hour");
      const minEndDate = minEnd.startOf("day");
      const minEndTime = minEnd;
      
      if (!endDateValue || !endTimeValue) {
        setEndDateValue(minEndDate);
        setEndTimeValue(minEndTime);
      } else {
        const currentEnd = endDateValue
          .hour(endTimeValue.hour())
          .minute(endTimeValue.minute())
          .second(0)
          .millisecond(0);
        if (currentEnd.isBefore(minEnd)) {
          setEndDateValue(minEndDate);
          setEndTimeValue(minEndTime);
        }
      }
    }
  }, [startDateValue, startTimeValue]);

  // Update endDate string
  useEffect(() => {
    if (endDateValue && endTimeValue) {
      const combined = endDateValue
        .hour(endTimeValue.hour())
        .minute(endTimeValue.minute())
        .second(0)
        .millisecond(0);
      setEndDate(combined.toISOString());
    }
  }, [endDateValue, endTimeValue]);

  // Calculate total cost
  const calculateTotal = () => {
    if (!startDate || !endDate || !car) return { rentalCost: 0, deposit: 0, days: 0, isValid: false, message: "" };
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (end <= start) {
      return { rentalCost: 0, deposit: 0, days: 0, isValid: false, message: "Thời gian kết thúc phải sau thời gian bắt đầu." };
    }

    const totalHours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);

    if (totalHours < 24) {
      return { 
        rentalCost: 0, 
        deposit: 0, 
        days: 0, 
        isValid: false, 
        message: "Thời gian thuê xe tối thiểu là 24 giờ." 
      };
    }

    const baseDays = Math.floor(totalHours / 24);
    const remainingHours = totalHours % 24;
    const bufferHours = 2;
    
    const days = remainingHours <= bufferHours ? baseDays : baseDays + 1;
    
    const rentalCost = days * (car.pricePerDay ?? 0);
    const deposit = rentalCost * 0.3;

    return { rentalCost, deposit, days, isValid: true, message: "" };
  };
  
  const costCalculation = calculateTotal();
  const totalCostForUI = costCalculation.rentalCost;
  const depositAmount = costCalculation.deposit;
  const { user } = useAuth();

  // Handle submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!costCalculation.isValid) {
      setError(costCalculation.message || "Thời gian đặt xe không hợp lệ.");
      return;
    }
    
    if (!car || totalCostForUI <= 0 || !pickupStationId || !returnStationId) {
      setError("Vui lòng điền đầy đủ thông tin thuê xe.");
      return;
    }

    if (!user?.id) {
      setError("Thiếu thông tin người dùng. Hãy đăng nhập lại.");
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const rentalData: IRentalRequest = {
        userId: user.id,
        vehicleId: car.vehicleId,
        startTime: new Date(startDate).toISOString(),
        endTime: new Date(endDate).toISOString(),
        status: "Booking",
        pickupStationId: pickupStationId,
        returnStationId: returnStationId
      };
      
      const createdRental = await createRental(rentalData);

      const totalPaymentAmount = paymentMethod === "full" 
        ? totalCostForUI + depositAmount 
        : depositAmount;

      const paymentData: IPaymentRequest = {
        userId: user.id,
        rentalId: (createdRental as any).rentalId ?? (createdRental as any).id, 
        amount: totalPaymentAmount,
        paymentMethod: "PayOS",
        type: "Rental",
        status: "Pending",
      };

      const paymentResponse = await createPaymentRequest(paymentData);
      const paymentId = (paymentResponse as any).paymentId;

      const checkoutUrl = (paymentResponse as any).checkoutUrl || (paymentResponse as any).paymentUrl;
      if (!checkoutUrl) {
        setError("Không thể lấy đường dẫn thanh toán.");
        return;
      }

      const elementId = "payos-modal-container";
      setShowPayOSDialog(true);

      const payOSConfig = {
        RETURN_URL: window.location.origin + "/payment-success",
        ELEMENT_ID: elementId,
        CHECKOUT_URL: checkoutUrl,
        embedded: true,
        onSuccess: async (_event: any) => {
          try {
            if (!paymentId) {
              setError("Thiếu mã thanh toán (paymentId). Không thể xác nhận.");
              return;
            }
            const confirmRes = await confirmPayment(paymentId);
            setShowPayOSDialog(false);
            
            const paidAmount = Number((confirmRes as any)?.amount ?? (confirmRes as any)?.Amount ?? 0);
            const summary = {
              id: (createdRental as any).rentalId ?? (createdRental as any).id ?? "",
              vehicleName: car?.vehicleName ?? (createdRental as any).vehicleName ?? "",
              startDate: (createdRental as any).startDate ?? (createdRental as any).startTime ?? startDate,
              endDate: (createdRental as any).endDate ?? (createdRental as any).endTime ?? endDate,
              totalCost: paidAmount > 0 ? paidAmount : ((createdRental as any).totalCost ?? totalCostForUI ?? 0),
              amount: paidAmount,
              status: "PAID",
            };
            navigate("/payment-success", {
              replace: true,
              state: { contract: summary },
            });
          } catch (err: any) {
            const msg = err?.response?.data?.message || "Xác nhận thanh toán thất bại.";
            setError(msg);
            setShowPayOSDialog(false);
          }
        },
        onCancel: (_event: any) => {
          setError("Bạn đã hủy thanh toán.");
          setShowPayOSDialog(false);
        },
        onExit: (_event: any) => {
          setShowPayOSDialog(false);
        },
      } as any;

      const payosModule: any = await import("payos-checkout");
      const PayOSCheckout = payosModule.default || payosModule;
      if (!PayOSCheckout || typeof PayOSCheckout.usePayOS !== "function") {
        setError("Dịch vụ thanh toán chưa sẵn sàng.");
        return;
      }

      setTimeout(() => {
        const container = document.getElementById(elementId);
        if (!container) {
          setError("Không tìm thấy container trong dialog.");
          return;
        }
        const { open } = PayOSCheckout.usePayOS(payOSConfig);
        open();
      }, 0);
      
    } catch (err: any) {
      setError(err.response?.data?.message || "Đặt xe thất bại. Vui lòng thử lại sau.");
    } finally {
      setLoading(false);
    }
  };

  // Guard clause
  if (!car) {
    return (
      <div className="checkout-page">
        <div className="checkout-container">
          <Card className="checkout-error-card animate-fade-in">
            <CardBody>
              <div className="checkout-error-content">
                <div className="checkout-error-icon">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 8v4M12 16h.01"/>
                  </svg>
                </div>
                <h2>Không tìm thấy thông tin xe</h2>
                <p>Vui lòng quay lại trang chủ và chọn xe bạn muốn thuê.</p>
                <Link to="/">
                  <Button variant="primary" size="lg">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M19 12H5M12 19l-7-7 7-7"/>
                    </svg>
                    Quay lại trang chủ
                  </Button>
                </Link>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    );
  }

  // Penalty type labels
  const getPenaltyLabel = (type: string) => {
    const labels: Record<string, string> = {
      "LateReturn": "Trả xe trễ giờ",
      "DamageExterior": "Hư hỏng ngoại thất",
      "DamageInterior": "Hư hỏng nội thất",
      "LostAccessory": "Mất phụ kiện",
      "CleaningFee": "Phí vệ sinh"
    };
    return labels[type] || type;
  };

  return (
    <ConfigProvider locale={locale}>
      <div className="checkout-page">
        {/* Header */}
        <div className="checkout-header">
          <div className="checkout-header-content">
            <Link to="/" className="checkout-back-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              Quay lại
            </Link>
            <div className="checkout-steps">
              <div className="checkout-step active">
                <span className="step-number">1</span>
                <span className="step-label">Thông tin</span>
              </div>
              <div className="checkout-step-line"></div>
              <div className="checkout-step">
                <span className="step-number">2</span>
                <span className="step-label">Thanh toán</span>
              </div>
              <div className="checkout-step-line"></div>
              <div className="checkout-step">
                <span className="step-number">3</span>
                <span className="step-label">Hoàn tất</span>
              </div>
            </div>
          </div>
        </div>

        <div className="checkout-container">
          <div className="checkout-grid">
            {/* Left Column - Form */}
            <div className="checkout-main">
              <h1 className="checkout-title animate-slide-up">Xác nhận đặt xe</h1>

              <form onSubmit={handleSubmit}>
                {/* Station Selection */}
                <Card className="checkout-card animate-slide-up" style={{ animationDelay: "0.1s" }}>
                  <CardHeader>
                    <div className="card-header-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                      </svg>
                    </div>
                    <h3>Trạm nhận & trả xe</h3>
                  </CardHeader>
                  <CardBody>
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10"/>
                            <path d="M12 6v6l4 2"/>
                          </svg>
                          Trạm nhận xe
                        </label>
                        <select 
                          value={pickupStationId} 
                          onChange={e => setPickupStationId(e.target.value)} 
                          required 
                          className="form-select"
                        >
                          <option value="" disabled>-- Chọn trạm nhận --</option>
                          {stations.map(station => (
                            <option key={station.stationId} value={station.stationId}>
                              {station.stationName} - {station.address}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="form-group">
                        <label className="form-label">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7"/>
                          </svg>
                          Trạm trả xe
                        </label>
                        <select 
                          value={returnStationId} 
                          onChange={e => setReturnStationId(e.target.value)} 
                          required 
                          className="form-select"
                        >
                          <option value="" disabled>-- Chọn trạm trả --</option>
                          {stations.map(station => (
                            <option key={station.stationId} value={station.stationId}>
                              {station.stationName} - {station.address}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </CardBody>
                </Card>

                {/* Date & Time Selection */}
                <Card className="checkout-card animate-slide-up" style={{ animationDelay: "0.15s" }}>
                  <CardHeader>
                    <div className="card-header-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                        <line x1="16" y1="2" x2="16" y2="6"/>
                        <line x1="8" y1="2" x2="8" y2="6"/>
                        <line x1="3" y1="10" x2="21" y2="10"/>
                      </svg>
                    </div>
                    <h3>Thời gian thuê xe</h3>
                  </CardHeader>
                  <CardBody>
                    <div className="datetime-grid">
                      <div className="datetime-group">
                        <label className="form-label">Nhận xe</label>
                        <div className="datetime-inputs">
                          <DatePicker
                            value={startDateValue}
                            onChange={(date) => {
                              if (date) {
                                const isToday = date.isSame(dayjs(), "day");
                                setStartDateValue(date);
                                if (isToday) {
                                  const rounded = roundUpToNearest30Min(dayjs());
                                  if (rounded.hour() < 8) {
                                    setStartTimeValue(date.hour(8).minute(0));
                                  } else if (rounded.hour() > 22 || (rounded.hour() === 22 && rounded.minute() > 30)) {
                                    const tomorrow = date.add(1, "day").hour(8).minute(0);
                                    setStartDateValue(tomorrow);
                                    setStartTimeValue(tomorrow);
                                  } else {
                                    setStartTimeValue(rounded);
                                  }
                                } else {
                                  if (!startTimeValue) {
                                    setStartTimeValue(date.hour(8).minute(0));
                                  }
                                }
                              } else {
                                setStartDateValue(null);
                                setStartTimeValue(null);
                              }
                            }}
                            disabledDate={(current) => current && current.isBefore(dayjs().startOf("day"))}
                            format="DD/MM/YYYY"
                            placeholder="Chọn ngày"
                            className="date-picker"
                          />
                          <TimePicker
                            value={startTimeValue}
                            onChange={(time) => setStartTimeValue(time)}
                            minuteStep={30}
                            format="HH:mm"
                            placeholder="Giờ"
                            disabledHours={() => {
                              const hours = [];
                              for (let i = 0; i < 8; i++) hours.push(i);
                              for (let i = 23; i < 24; i++) hours.push(i);
                              return hours;
                            }}
                            disabledMinutes={(selectedHour) => selectedHour === 22 ? [30, 45] : []}
                            className="time-picker"
                          />
                        </div>
                      </div>
                      <div className="datetime-divider">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                      </div>
                      <div className="datetime-group">
                        <label className="form-label">Trả xe</label>
                        <div className="datetime-inputs">
                          <DatePicker
                            value={endDateValue}
                            onChange={(date) => {
                              if (date) {
                                const isToday = date.isSame(dayjs(), "day");
                                setEndDateValue(date);
                                if (isToday) {
                                  const rounded = roundUpToNearest30Min(dayjs());
                                  if (rounded.hour() < 8) {
                                    setEndTimeValue(date.hour(8).minute(0));
                                  } else if (rounded.hour() > 22 || (rounded.hour() === 22 && rounded.minute() > 30)) {
                                    const tomorrow = date.add(1, "day").hour(8).minute(0);
                                    setEndDateValue(tomorrow);
                                    setEndTimeValue(tomorrow);
                                  } else {
                                    setEndTimeValue(rounded);
                                  }
                                } else if (startDateValue && date.isSame(startDateValue, "day") && startTimeValue) {
                                  const nextSlot = startTimeValue.add(30, "minute");
                                  if (nextSlot.hour() > 22 || (nextSlot.hour() === 22 && nextSlot.minute() > 30)) {
                                    const tomorrow = date.add(1, "day").hour(8).minute(0);
                                    setEndDateValue(tomorrow);
                                    setEndTimeValue(tomorrow);
                                  } else {
                                    setEndTimeValue(nextSlot);
                                  }
                                } else {
                                  if (!endTimeValue) {
                                    setEndTimeValue(date.hour(8).minute(0));
                                  }
                                }
                              } else {
                                setEndDateValue(null);
                                setEndTimeValue(null);
                              }
                            }}
                            disabledDate={(current) => {
                              if (!current) return false;
                              if (startDateValue && startTimeValue) {
                                const minEnd = startDateValue
                                  .hour(startTimeValue.hour())
                                  .minute(startTimeValue.minute())
                                  .add(24, "hour")
                                  .startOf("day");
                                return current.isBefore(minEnd);
                              }
                              return current.isBefore(dayjs().startOf("day"));
                            }}
                            format="DD/MM/YYYY"
                            placeholder="Chọn ngày"
                            className="date-picker"
                          />
                          <TimePicker
                            value={endTimeValue}
                            onChange={(time) => setEndTimeValue(time)}
                            minuteStep={30}
                            format="HH:mm"
                            placeholder="Giờ"
                            disabledHours={() => {
                              const hours = [];
                              for (let i = 0; i < 8; i++) hours.push(i);
                              for (let i = 23; i < 24; i++) hours.push(i);
                              return hours;
                            }}
                            disabledMinutes={(selectedHour) => {
                              if (selectedHour === 22) return [30, 45];
                              if (startDateValue && endDateValue && startDateValue.isSame(endDateValue, "day") && startTimeValue) {
                                const startHour = startTimeValue.hour();
                                const startMin = startTimeValue.minute();
                                if (selectedHour < startHour) {
                                  return Array.from({ length: 60 }, (_, i) => i);
                                }
                                if (selectedHour === startHour) {
                                  return Array.from({ length: startMin + 1 }, (_, i) => i);
                                }
                              }
                              return [];
                            }}
                            className="time-picker"
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* Validation message */}
                    {!costCalculation.isValid && costCalculation.message && (
                      <Alert variant="error" className="mt-4">
                        {costCalculation.message}
                      </Alert>
                    )}

                    {/* Duration info */}
                    {costCalculation.isValid && (
                      <div className="duration-info">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"/>
                          <path d="M12 6v6l4 2"/>
                        </svg>
                        <span>Thời gian thuê: <strong>{costCalculation.days} ngày</strong></span>
                      </div>
                    )}
                  </CardBody>
                </Card>

                {/* Payment Method */}
                {costCalculation.isValid && (
                  <Card className="checkout-card animate-slide-up" style={{ animationDelay: "0.2s" }}>
                    <CardHeader>
                      <div className="card-header-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                          <line x1="1" y1="10" x2="23" y2="10"/>
                        </svg>
                      </div>
                      <h3>Phương thức thanh toán</h3>
                    </CardHeader>
                    <CardBody>
                      <div className="payment-options">
                        <label className={`payment-option ${paymentMethod === "full" ? "active" : ""}`}>
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="full"
                            checked={paymentMethod === "full"}
                            onChange={(e) => setPaymentMethod(e.target.value as "full" | "deposit_only")}
                          />
                          <div className="payment-option-content">
                            <div className="payment-option-icon">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                                <polyline points="22,4 12,14.01 9,11.01"/>
                              </svg>
                            </div>
                            <div className="payment-option-text">
                              <span className="payment-option-title">Thanh toán trước</span>
                              <span className="payment-option-desc">Thanh toán toàn bộ tiền thuê và cọc ngay bây giờ</span>
                            </div>
                            <Badge variant="success">Khuyến nghị</Badge>
                          </div>
                        </label>
                        <label className={`payment-option ${paymentMethod === "deposit_only" ? "active" : ""}`}>
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="deposit_only"
                            checked={paymentMethod === "deposit_only"}
                            onChange={(e) => setPaymentMethod(e.target.value as "full" | "deposit_only")}
                          />
                          <div className="payment-option-content">
                            <div className="payment-option-icon">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10"/>
                                <path d="M12 6v6l4 2"/>
                              </svg>
                            </div>
                            <div className="payment-option-text">
                              <span className="payment-option-title">Thanh toán khi nhận xe</span>
                              <span className="payment-option-desc">Chỉ thanh toán cọc trước, phần còn lại thanh toán khi nhận xe</span>
                            </div>
                          </div>
                        </label>
                      </div>
                    </CardBody>
                  </Card>
                )}

                {/* Penalty Rates */}
                <div className="penalty-section animate-slide-up" style={{ animationDelay: "0.25s" }}>
                  <button
                    type="button"
                    onClick={() => setShowPenaltyRates(!showPenaltyRates)}
                    className="penalty-toggle"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                    {showPenaltyRates ? "Ẩn" : "Xem"} bảng giá phạt
                    <svg 
                      width="16" 
                      height="16" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2"
                      className={`penalty-toggle-icon ${showPenaltyRates ? "rotated" : ""}`}
                    >
                      <polyline points="6,9 12,15 18,9"/>
                    </svg>
                  </button>
                  
                  {showPenaltyRates && (
                    <Card className="penalty-card animate-fade-in">
                      <CardBody>
                        <h4 className="penalty-title">Bảng giá phạt</h4>
                        {penalties.length === 0 ? (
                          <p className="penalty-empty">Chưa có thông tin về mức phạt.</p>
                        ) : (
                          <div className="penalty-table">
                            <div className="penalty-header">
                              <span>Loại vi phạm</span>
                              <span>Mô tả</span>
                              <span>Mức phạt</span>
                            </div>
                            {penalties.map((penalty) => (
                              <div key={penalty.penaltyId} className="penalty-row">
                                <span className="penalty-type">{getPenaltyLabel(penalty.violationType)}</span>
                                <span className="penalty-desc">{penalty.description}</span>
                                <span className="penalty-amount">{formatPrice(penalty.amount)}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </CardBody>
                    </Card>
                  )}
                </div>

                {/* Error */}
                {error && (
                  <Alert variant="error" className="animate-shake">
                    {error}
                  </Alert>
                )}

                {/* Submit Button - Mobile */}
                <div className="checkout-submit-mobile">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    isBlock
                    disabled={loading || !costCalculation.isValid}
                    className="checkout-submit-btn"
                  >
                    {loading ? (
                      <>
                        <Spinner size="sm" />
                        Đang xử lý...
                      </>
                    ) : (
                      <>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                          <line x1="1" y1="10" x2="23" y2="10"/>
                        </svg>
                        Tiến hành thanh toán
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </div>

            {/* Right Column - Order Summary */}
            <div className="checkout-sidebar">
              <div className="checkout-sidebar-sticky">
                {/* Vehicle Card */}
                <Card className="vehicle-summary-card animate-slide-up" style={{ animationDelay: "0.1s" }}>
                  <CardBody>
                    <div className="vehicle-summary">
                      <img 
                        src={car.imageUrl || "/images/car-vf7.jpg"} 
                        alt={car.vehicleName}
                        className="vehicle-summary-image"
                      />
                      <div className="vehicle-summary-info">
                        <h3 className="vehicle-summary-name">{car.vehicleName}</h3>
                        <div className="vehicle-summary-meta">
                          <Badge variant="secondary">{car.vehicleType || "Ô tô điện"}</Badge>
                          <span className="vehicle-summary-price">
                            {formatPrice(car.pricePerDay)}/ngày
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardBody>
                </Card>

                {/* Price Summary */}
                {costCalculation.isValid && (
                  <Card className="price-summary-card animate-slide-up" style={{ animationDelay: "0.15s" }}>
                    <CardHeader>
                      <h3>Chi tiết thanh toán</h3>
                    </CardHeader>
                    <CardBody>
                      <div className="price-breakdown">
                        <div className="price-row">
                          <span>Tiền thuê xe</span>
                          <span>{costCalculation.days} ngày × {formatPrice(car.pricePerDay)}</span>
                        </div>
                        <div className="price-row subtotal">
                          <span>Tổng tiền thuê</span>
                          <span>{formatPrice(costCalculation.rentalCost)}</span>
                        </div>
                        <div className="price-row deposit">
                          <span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                            </svg>
                            Tiền cọc (30%)
                          </span>
                          <span>{formatPrice(depositAmount)}</span>
                        </div>
                        
                        {paymentMethod === "deposit_only" && (
                          <div className="price-row remaining">
                            <span>Còn lại (trả khi nhận xe)</span>
                            <span>{formatPrice(costCalculation.rentalCost - depositAmount)}</span>
                          </div>
                        )}
                        
                        <div className="price-divider"></div>
                        
                        <div className="price-row total">
                          <span>
                            {paymentMethod === "deposit_only" ? "Thanh toán ngay (cọc)" : "Tổng thanh toán"}
                          </span>
                          <span className="total-amount">
                            {formatPrice(paymentMethod === "full" 
                              ? costCalculation.rentalCost + depositAmount 
                              : depositAmount)}
                          </span>
                        </div>
                      </div>
                      
                      <div className="price-note">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"/>
                          <path d="M12 16v-4M12 8h.01"/>
                        </svg>
                        {paymentMethod === "full" 
                          ? "Tiền cọc sẽ được hoàn lại sau khi trả xe (trừ phí phạt nếu có)"
                          : "Bạn sẽ thanh toán phần còn lại khi nhận xe tại trạm"}
                      </div>

                      {/* Submit Button - Desktop */}
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        isBlock
                        disabled={loading || !costCalculation.isValid}
                        className="checkout-submit-btn checkout-submit-desktop"
                        onClick={handleSubmit}
                      >
                        {loading ? (
                          <>
                            <Spinner size="sm" />
                            Đang xử lý...
                          </>
                        ) : (
                          <>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                              <line x1="1" y1="10" x2="23" y2="10"/>
                            </svg>
                            Tiến hành thanh toán
                          </>
                        )}
                      </Button>
                    </CardBody>
                  </Card>
                )}

                {/* Trust Badges */}
                <div className="trust-badges animate-slide-up" style={{ animationDelay: "0.2s" }}>
                  <div className="trust-badge">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                    <span>Thanh toán an toàn</span>
                  </div>
                  <div className="trust-badge">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                      <polyline points="22,4 12,14.01 9,11.01"/>
                    </svg>
                    <span>Hoàn tiền 100%</span>
                  </div>
                  <div className="trust-badge">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                      <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                    </svg>
                    <span>Hỗ trợ 24/7</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PayOS Modal */}
        {showPayOSDialog && (
          <div className="payos-modal-overlay" onClick={() => setShowPayOSDialog(false)}>
            <div className="payos-modal" onClick={e => e.stopPropagation()}>
              <div className="payos-modal-header">
                <h3>Thanh toán qua PayOS</h3>
                <button 
                  className="payos-modal-close" 
                  onClick={() => setShowPayOSDialog(false)}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
              <div className="payos-modal-body">
                <div id="payos-modal-container"></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </ConfigProvider>
  );
}
