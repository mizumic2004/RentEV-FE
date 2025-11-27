// File: src/components/AuthForm.tsx

import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { register, verifyOtp, resendVerificationEmail } from "../services/auth";
import { useAuth } from "../context/AuthContext";
import type { LoginResponseFromBE } from "../services/auth";

const DEVICE_STORAGE_KEY = "greengo_trusted_device_id";

const generateDeviceId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.floor(Math.random() * 1e9).toString(36)}`;
};

const getDeviceIdFromStorage = (): string | null => {
  if (typeof window === "undefined") return null;
  let stored = localStorage.getItem(DEVICE_STORAGE_KEY);
  if (!stored) {
    stored = generateDeviceId();
    localStorage.setItem(DEVICE_STORAGE_KEY, stored);
  }
  return stored;
};

type Props = Readonly<{
  mode: "login" | "register";
}>;

export default function AuthForm({ mode }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [identityCard, setIdentityCard] = useState("");
  const [driverLicense, setDriverLicense] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [otpStep, setOtpStep] = useState<{ otpRequestId: string; redirectTo?: string; deviceId?: string } | null>(null);
  const [awaitingEmailVerification, setAwaitingEmailVerification] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(false);
  const [deviceId, setDeviceId] = useState<string | null>(null);
  const [otpCountdown, setOtpCountdown] = useState(0);
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [resendOtpLoading, setResendOtpLoading] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  const { login: loginContext, completeLoginWithToken } = useAuth();

  const isLogin = mode === "login";

  useEffect(() => {
    const stored = getDeviceIdFromStorage();
    if (stored) setDeviceId(stored);
  }, []);

  const resolveDeviceId = (): string | undefined => {
    let current = deviceId;
    if (!current) {
      current = getDeviceIdFromStorage();
      if (current) setDeviceId(current);
    }
    return current ?? undefined;
  };

  const stopOtpCountdown = () => {
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
      countdownRef.current = null;
    }
    setOtpCountdown(0);
  };

  const startOtpCountdown = (seconds = 360) => {
    stopOtpCountdown();
    setOtpCountdown(seconds);
    countdownRef.current = setInterval(() => {
      setOtpCountdown((prev) => {
        if (prev <= 1) {
          if (countdownRef.current) {
            clearInterval(countdownRef.current);
            countdownRef.current = null;
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    return () => stopOtpCountdown();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otpStep) {
      await handleOtpSubmit();
      return;
    }
    setLoading(true);
    setError(null);
    setInfoMessage(null);

    if (isLogin) {
      try {
        const redirectTo = (location.state as any)?.from?.pathname as string | undefined;
        const currentDeviceId = resolveDeviceId();
        const result = await loginContext(email, password, redirectTo, currentDeviceId);
        handleLoginResult(result, redirectTo, currentDeviceId);
      } catch (err: any) {
        setError(err.response?.data?.message || err.message || "Đăng nhập thất bại");
      } finally {
        setLoading(false);
      }
    } else {
      const registerData = { fullName, email, password, phone, identityCard, driverLicense };
      
      try {
        await register(registerData);
        setRegistrationSuccess(true);
        setInfoMessage("Đăng ký thành công! Vui lòng kiểm tra email để xác thực tài khoản.");
      } catch (err: any) {
        setError(err.response?.data?.message || "Đăng ký thất bại.");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleLoginResult = (result: LoginResponseFromBE, redirectTo?: string, currentDeviceId?: string, isResend?: boolean) => {
    if (result.token) {
      stopOtpCountdown();
      return;
    }
    if (result.requiresOtp && result.otpRequestId) {
      setOtpStep({ otpRequestId: result.otpRequestId, redirectTo, deviceId: currentDeviceId });
      setInfoMessage(result.message ?? "Nhập mã OTP vừa được gửi tới email của bạn.");
      setAwaitingEmailVerification(false);
      setOtpCode("");
      if (!isResend) setRememberDevice(false);
      startOtpCountdown();
      return;
    }
    if (result.requiresEmailVerification) {
      setAwaitingEmailVerification(true);
      setInfoMessage(result.message ?? "Email chưa được xác thực. Hãy kiểm tra hộp thư.");
      stopOtpCountdown();
      return;
    }
    setError(result.message || "Đăng nhập thất bại.");
  };

  const handleOtpSubmit = async () => {
    if (!otpStep) return;
    setLoading(true);
    setError(null);
    try {
      const response = await verifyOtp({
        otpRequestId: otpStep.otpRequestId,
        code: otpCode,
        rememberDevice,
        deviceId: otpStep.deviceId || resolveDeviceId(),
      });
      if (response.token) {
        completeLoginWithToken(response.token, otpStep.redirectTo);
        setOtpStep(null);
        setOtpCode("");
        setRememberDevice(false);
        stopOtpCountdown();
      } else {
        setError(response.message || "OTP không hợp lệ.");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Xác thực OTP thất bại.");
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    if (!email) {
      setError("Vui lòng nhập email trước khi yêu cầu gửi lại.");
      return;
    }
    setResendLoading(true);
    setError(null);
    try {
      await resendVerificationEmail(email);
      setInfoMessage("Đã gửi lại email xác thực. Vui lòng kiểm tra hộp thư.");
    } catch (err: any) {
      setError(err.response?.data?.message || "Không thể gửi lại email xác thực.");
    } finally {
      setResendLoading(false);
    }
  };

  const resetOtpStep = () => {
    setOtpStep(null);
    setOtpCode("");
    setInfoMessage(null);
    setRememberDevice(false);
    stopOtpCountdown();
  };

  const handleResendOtp = async () => {
    if (!otpStep) return;
    setResendOtpLoading(true);
    setError(null);
    try {
      const currentDeviceId = otpStep.deviceId || resolveDeviceId();
      const result = await loginContext(email, password, otpStep.redirectTo, currentDeviceId);
      handleLoginResult(result, otpStep.redirectTo, currentDeviceId, true);
    } catch (err: any) {
      setError(err.response?.data?.message || "Không thể gửi lại OTP.");
    } finally {
      setResendOtpLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      {!otpStep && (
        <>
          {!isLogin && (
            <>
              <div className="form-group">
                <label>Họ và tên</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  placeholder="Nguyễn Văn A"
                  required
                />
              </div>
              <div className="form-group">
                <label>Số điện thoại</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="0901234567"
                  required
                />
              </div>
            </>
          )}

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="email@example.com"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Mật khẩu</label>
            <div className="input-password">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
              >
                {showPassword ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>
          </div>

          {!isLogin && (
            <>
              <div className="form-group">
                <label>CCCD/CMND</label>
                <input
                  type="text"
                  value={identityCard}
                  onChange={e => setIdentityCard(e.target.value)}
                  placeholder="012345678901"
                  required
                />
              </div>
              <div className="form-group">
                <label>Số giấy phép lái xe</label>
                <input
                  type="text"
                  value={driverLicense}
                  onChange={e => setDriverLicense(e.target.value)}
                  placeholder="B2-123456"
                  required
                />
              </div>
            </>
          )}
        </>
      )}

      {otpStep && (
        <div className="otp-section">
          <div className="otp-header">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#0d9488" strokeWidth="1.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="M12 8v4M12 16h.01"/>
            </svg>
            <h3>Xác thực OTP</h3>
            <p>Mã OTP đã được gửi tới email của bạn</p>
          </div>
          
          <div className="form-group">
            <label>Nhập mã OTP (6 chữ số)</label>
            <input
              type="text"
              value={otpCode}
              onChange={e => setOtpCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              placeholder="000000"
              maxLength={6}
              required
              className="otp-input"
            />
          </div>

          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={rememberDevice}
              onChange={(e) => setRememberDevice(e.target.checked)}
            />
            <span>Ghi nhớ thiết bị này (30 ngày)</span>
          </label>
          <small>Chỉ bật tùy chọn này trên thiết bị cá nhân</small>

          <div className="otp-actions">
            <button
              type="button"
              onClick={handleResendOtp}
              disabled={otpCountdown > 0 || resendOtpLoading}
              className="btn-secondary"
            >
              {resendOtpLoading
                ? "Đang gửi..."
                : otpCountdown > 0
                  ? `Gửi lại OTP (${otpCountdown}s)`
                  : "Gửi lại OTP"}
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="message message--error">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          {error}
        </div>
      )}
      
      {infoMessage && (
        <div className="message message--success">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22,4 12,14.01 9,11.01"/>
          </svg>
          {infoMessage}
        </div>
      )}

      {awaitingEmailVerification && (
        <button
          type="button"
          onClick={handleResendVerification}
          disabled={resendLoading}
          className="btn-secondary"
        >
          {resendLoading ? "Đang gửi..." : "Gửi lại email xác thực"}
        </button>
      )}

      <div className="form-actions">
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? (
            <>
              <span className="spinner"></span>
              Đang xử lý...
            </>
          ) : otpStep ? (
            "Xác nhận OTP"
          ) : isLogin ? (
            "Đăng nhập"
          ) : (
            "Đăng ký"
          )}
        </button>
        
        {otpStep && (
          <button type="button" onClick={resetOtpStep} className="btn-secondary">
            Quay lại
          </button>
        )}
        
        {!isLogin && registrationSuccess && (
          <button type="button" onClick={() => navigate("/login")} className="btn-secondary">
            Đến trang đăng nhập
          </button>
        )}
      </div>
    </form>
  );
}
