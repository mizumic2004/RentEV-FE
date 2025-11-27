import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getVehicleById } from "../../services/vehicle";
import { type IVehicle, type IFeedback } from "../../types";
import { formatVietnamDateOnly } from "../../utils/dateTime";
import { 
  getFeedbacksByVehicle, 
  getAverageRatingByVehicle, 
  checkFeedbackEligibility, 
  createFeedback 
} from "../../services/rental";
import { useAuth } from "../../context/AuthContext";
import "./CarDetailPage.css";

export default function CarDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [vehicle, setVehicle] = useState<IVehicle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Feedback state
  const [feedbacks, setFeedbacks] = useState<IFeedback[]>([]);
  const [averageRating, setAverageRating] = useState<number>(0);
  const [loadingFeedbacks, setLoadingFeedbacks] = useState(false);
  const [canReview, setCanReview] = useState(false);
  const [eligibleRentalId, setEligibleRentalId] = useState<string | null>(null);
  const [hasReviewed, setHasReviewed] = useState(false);
  
  // Review form state
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState<string>("");
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError("ID xe không hợp lệ");
      setLoading(false);
      return;
    }

    const fetchVehicle = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getVehicleById(id);
        setVehicle(data);
      } catch (err: any) {
        console.error("Error loading vehicle:", err);
        setError("Không tìm thấy xe hoặc có lỗi xảy ra.");
      } finally {
        setLoading(false);
      }
    };

    fetchVehicle();
  }, [id]);

  // Load feedbacks and check eligibility
  useEffect(() => {
    if (!id) return;

    const loadFeedbacks = async () => {
      try {
        setLoadingFeedbacks(true);
        const [feedbacksData, avgRating] = await Promise.all([
          getFeedbacksByVehicle(id),
          getAverageRatingByVehicle(id)
        ]);
        setFeedbacks(feedbacksData);
        setAverageRating(avgRating);

        if (user && user.role === "RENTER") {
          try {
            const eligibility = await checkFeedbackEligibility(id);
            setCanReview(eligibility.canReview);
            if (eligibility.canReview && eligibility.rentalId) {
              setEligibleRentalId(eligibility.rentalId);
              const userId = user.id || user.userId;
              const userFeedback = feedbacksData.find(f => f.userId === userId);
              setHasReviewed(!!userFeedback);
            } else {
              setCanReview(false);
              setHasReviewed(false);
            }
          } catch (err: any) {
            console.error("Error checking eligibility:", err);
            setCanReview(false);
          }
        } else {
          setCanReview(false);
          setHasReviewed(false);
        }
      } catch (err: any) {
        console.error("Error loading feedbacks:", err);
      } finally {
        setLoadingFeedbacks(false);
      }
    };

    loadFeedbacks();
  }, [id, user]);

  const getVehicleImage = (vehicle: IVehicle) => {
    if (vehicle.imageUrl) {
      return vehicle.imageUrl;
    }

    const name = vehicle.vehicleName.toLowerCase();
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

  const formatPrice = (price?: number) => {
    if (!price) return "Liên hệ";
    return new Intl.NumberFormat("vi-VN").format(price) + " đ";
  };

  const handleBookNow = () => {
    if (vehicle) {
      navigate("/checkout", { state: { car: vehicle } });
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !eligibleRentalId || !id) return;

    if (rating < 1 || rating > 5) {
      setReviewError("Vui lòng chọn điểm đánh giá từ 1 đến 5.");
      return;
    }

    setSubmittingReview(true);
    setReviewError(null);

    try {
      await createFeedback({
        rentalId: eligibleRentalId,
        rating,
        comment: comment.trim() || undefined
      });

      const [feedbacksData, avgRating] = await Promise.all([
        getFeedbacksByVehicle(id),
        getAverageRatingByVehicle(id)
      ]);
      setFeedbacks(feedbacksData);
      setAverageRating(avgRating);
      setHasReviewed(true);
      setShowReviewForm(false);
      setRating(5);
      setComment("");
    } catch (err: any) {
      console.error("Error submitting review:", err);
      setReviewError(err.response?.data?.message || "Không thể gửi đánh giá. Vui lòng thử lại.");
    } finally {
      setSubmittingReview(false);
    }
  };

  const formatDate = (dateString?: string | null) => {
    return formatVietnamDateOnly(dateString);
  };

  if (loading) {
    return (
      <div className="detail-page">
        <div className="detail-loading">
          <div className="detail-loading__spinner"></div>
          <p>Đang tải chi tiết xe...</p>
        </div>
      </div>
    );
  }

  if (error || !vehicle) {
    return (
      <div className="detail-page">
        <div className="detail-error">
          <div className="detail-error__icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 8v4M12 16h.01"/>
            </svg>
          </div>
          <h2>Không tìm thấy xe</h2>
          <p>{error || "Xe không tồn tại hoặc đã bị xóa."}</p>
          <Link to="/" className="detail-error__btn">
            Quay về trang chủ
          </Link>
        </div>
      </div>
    );
  }

  const utilities = vehicle.utilities
    ? vehicle.utilities.split(",").map((u) => u.trim()).filter((u) => u)
    : [];

  return (
    <div className="detail-page">
      {/* Breadcrumb */}
      <div className="detail-breadcrumb">
        <div className="detail-breadcrumb__container">
          <Link to="/" className="detail-breadcrumb__link">Trang chủ</Link>
          <span className="detail-breadcrumb__separator">/</span>
          <span className="detail-breadcrumb__current">{vehicle.vehicleName}</span>
        </div>
      </div>

      <div className="detail-container">
        {/* Main Grid */}
        <div className="detail-grid">
          {/* Image Section */}
          <div className="detail-gallery">
            <div className="detail-gallery__main">
              <img
                src={getVehicleImage(vehicle)}
                alt={vehicle.vehicleName}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/images/car-vf7.jpg";
                }}
              />
              {vehicle.status && (
                <span className={`detail-gallery__badge ${vehicle.status === "Available" ? "available" : "unavailable"}`}>
                  {vehicle.status === "Available" ? "Có sẵn" : vehicle.status}
                </span>
              )}
            </div>
          </div>

          {/* Info Section */}
          <div className="detail-info">
            <div className="detail-info__header">
              <h1 className="detail-info__title">{vehicle.vehicleName}</h1>
              {vehicle.vehicleType && (
                <span className="detail-info__type">{vehicle.vehicleType}</span>
              )}
            </div>

            {/* Rating */}
            {averageRating > 0 && (
              <div className="detail-info__rating">
                <div className="detail-info__stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill={star <= Math.round(averageRating) ? "#fbbf24" : "none"}
                      stroke="#fbbf24"
                      strokeWidth="2"
                    >
                      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                    </svg>
                  ))}
                </div>
                <span className="detail-info__rating-text">
                  {averageRating.toFixed(1)} ({feedbacks.length} đánh giá)
                </span>
              </div>
            )}

            {/* Price */}
            <div className="detail-info__price">
              <span className="detail-info__price-value">{formatPrice(vehicle.pricePerDay)}</span>
              <span className="detail-info__price-unit">/ngày</span>
            </div>

            {/* Description */}
            {vehicle.description && (
              <div className="detail-section">
                <h3 className="detail-section__title">Mô tả</h3>
                <p className="detail-section__text">{vehicle.description}</p>
              </div>
            )}

            {/* Specs */}
            <div className="detail-section">
              <h3 className="detail-section__title">Thông số kỹ thuật</h3>
              <div className="detail-specs">
                {vehicle.batteryCapacity && (
                  <div className="detail-spec">
                    <div className="detail-spec__icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="1" y="6" width="18" height="12" rx="2" ry="2"/>
                        <line x1="23" y1="13" x2="23" y2="11"/>
                        <line x1="6" y1="10" x2="6" y2="14"/>
                        <line x1="10" y1="10" x2="10" y2="14"/>
                      </svg>
                    </div>
                    <div className="detail-spec__content">
                      <span className="detail-spec__label">Dung lượng pin</span>
                      <span className="detail-spec__value">{vehicle.batteryCapacity} kWh</span>
                    </div>
                  </div>
                )}
                {vehicle.seatingCapacity && (
                  <div className="detail-spec">
                    <div className="detail-spec__icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                        <circle cx="9" cy="7" r="4"/>
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                      </svg>
                    </div>
                    <div className="detail-spec__content">
                      <span className="detail-spec__label">Số chỗ ngồi</span>
                      <span className="detail-spec__value">{vehicle.seatingCapacity} chỗ</span>
                    </div>
                  </div>
                )}
                {vehicle.licensePlate && (
                  <div className="detail-spec">
                    <div className="detail-spec__icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="1" y="3" width="15" height="13"/>
                        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                        <circle cx="5.5" cy="18.5" r="2.5"/>
                        <circle cx="18.5" cy="18.5" r="2.5"/>
                      </svg>
                    </div>
                    <div className="detail-spec__content">
                      <span className="detail-spec__label">Biển số</span>
                      <span className="detail-spec__value">{vehicle.licensePlate}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Utilities */}
            {utilities.length > 0 && (
              <div className="detail-section">
                <h3 className="detail-section__title">Tiện ích</h3>
                <div className="detail-utilities">
                  {utilities.map((utility, index) => (
                    <span key={index} className="detail-utility">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                        <polyline points="22,4 12,14.01 9,11.01"/>
                      </svg>
                      {utility}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            <div className="detail-cta">
              {vehicle.status === "Available" && vehicle.pricePerDay && vehicle.pricePerDay > 0 ? (
                <button onClick={handleBookNow} className="detail-cta__btn">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  Thuê ngay
                </button>
              ) : (
                <button className="detail-cta__btn disabled" disabled>
                  Không có sẵn
                </button>
              )}
              <p className="detail-cta__note">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                Đặt cọc 30% - Hoàn tiền nếu hủy trước 24h
              </p>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="detail-reviews">
          <div className="detail-reviews__header">
            <h2 className="detail-reviews__title">Đánh giá và nhận xét</h2>
            {averageRating > 0 && (
              <div className="detail-reviews__summary">
                <span className="detail-reviews__score">{averageRating.toFixed(1)}</span>
                <div className="detail-reviews__stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill={star <= Math.round(averageRating) ? "#fbbf24" : "none"}
                      stroke="#fbbf24"
                      strokeWidth="2"
                    >
                      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                    </svg>
                  ))}
                </div>
                <span className="detail-reviews__count">({feedbacks.length} đánh giá)</span>
              </div>
            )}
          </div>

          {/* Review Form */}
          {canReview && !hasReviewed && user && (
            <div className="detail-reviews__form-section">
              {!showReviewForm ? (
                <button onClick={() => setShowReviewForm(true)} className="detail-reviews__write-btn">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                  </svg>
                  Viết đánh giá
                </button>
              ) : (
                <form onSubmit={handleSubmitReview} className="review-form">
                  <h3 className="review-form__title">Đánh giá của bạn</h3>
                  
                  <div className="review-form__rating">
                    <label>Điểm đánh giá</label>
                    <div className="review-form__stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className={`review-form__star ${star <= rating ? "active" : ""}`}
                        >
                          <svg width="32" height="32" viewBox="0 0 24 24" fill={star <= rating ? "#fbbf24" : "none"} stroke="#fbbf24" strokeWidth="2">
                            <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                          </svg>
                        </button>
                      ))}
                      <span className="review-form__rating-text">{rating}/5</span>
                    </div>
                  </div>

                  <div className="review-form__comment">
                    <label>Nhận xét</label>
                    <textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Chia sẻ trải nghiệm của bạn về xe này..."
                      rows={4}
                    />
                  </div>

                  {reviewError && (
                    <div className="review-form__error">{reviewError}</div>
                  )}

                  <div className="review-form__actions">
                    <button type="submit" className="review-form__submit" disabled={submittingReview}>
                      {submittingReview ? "Đang gửi..." : "Gửi đánh giá"}
                    </button>
                    <button
                      type="button"
                      onClick={() => { setShowReviewForm(false); setReviewError(null); }}
                      className="review-form__cancel"
                      disabled={submittingReview}
                    >
                      Hủy
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {hasReviewed && (
            <div className="detail-reviews__reviewed">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22,4 12,14.01 9,11.01"/>
              </svg>
              Bạn đã đánh giá xe này
            </div>
          )}

          {/* Feedbacks List */}
          <div className="detail-reviews__list">
            {loadingFeedbacks ? (
              <div className="detail-reviews__loading">Đang tải đánh giá...</div>
            ) : feedbacks.length === 0 ? (
              <div className="detail-reviews__empty">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
                <p>Chưa có đánh giá nào</p>
                <span>Hãy là người đầu tiên đánh giá xe này!</span>
              </div>
            ) : (
              feedbacks.map((feedback) => (
                <div key={feedback.feedbackId} className="review-card">
                  <div className="review-card__header">
                    <div className="review-card__user">
                      <div className="review-card__avatar">
                        {(feedback.userName || "K").charAt(0).toUpperCase()}
                      </div>
                      <div className="review-card__info">
                        <span className="review-card__name">{feedback.userName || "Khách hàng"}</span>
                        <span className="review-card__date">{formatDate(feedback.createdAt)}</span>
                      </div>
                    </div>
                    {feedback.rating && (
                      <div className="review-card__rating">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <svg
                            key={star}
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill={star <= feedback.rating! ? "#fbbf24" : "none"}
                            stroke="#fbbf24"
                            strokeWidth="2"
                          >
                            <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                          </svg>
                        ))}
                      </div>
                    )}
                  </div>
                  {feedback.comment && (
                    <p className="review-card__comment">{feedback.comment}</p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
