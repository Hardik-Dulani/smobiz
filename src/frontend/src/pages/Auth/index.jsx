import { useState } from "react";

import {
  registerUser,
  requestLoginOtp,
  verifyLoginOtp,
} from "../../services/authService";

export default function AuthPage({ onLogin }) {
  const [mode, setMode] = useState("login");

  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] =
    useState("");

  const [phoneNumber, setPhoneNumber] =
    useState("");

  const [otp, setOtp] = useState("");

  const [otpSent, setOtpSent] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const saveAuth = (data) => {
    localStorage.setItem(
      "ACCESS_TOKEN",
      data.access_token
    );

    localStorage.setItem(
      "USER_ID",
      data.user.id
    );

    localStorage.setItem(
      "THEME",
      data.user.theme
    );

    localStorage.setItem(
      "BUSINESS_NAME",
      data.user.business_name
    );
localStorage.setItem(
  "app-theme",
  data.user.theme
);
    onLogin();
  };

  const handleRegister = async () => {
    try {
      const cleanedPhone =
        phoneNumber.replace(/\D/g, "");

      if (
        !/^[6-9]\d{9}$/.test(
          cleanedPhone
        )
      ) {
        alert(
          "Enter a valid Indian phone number"
        );
        return;
      }

      setLoading(true);

      const data =
        await registerUser({
          full_name: fullName,
          business_name: businessName,
          phone_number: cleanedPhone,
        });

      saveAuth(data);
    } catch (err) {
      console.error(err);

      alert(
        err?.detail ||
          "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async () => {
    try {
      const cleanedPhone =
        phoneNumber.replace(/\D/g, "");

      if (
        !/^[6-9]\d{9}$/.test(
          cleanedPhone
        )
      ) {
        alert(
          "Enter a valid Indian phone number"
        );
        return;
      }

      setLoading(true);

      await requestLoginOtp(
        cleanedPhone
      );

      setOtpSent(true);
    } catch (err) {
      console.error(err);

      alert(
        err?.detail ||
          "Failed to send OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp =
    async () => {
      try {
        setLoading(true);

        const data =
          await verifyLoginOtp(
            phoneNumber,
            otp
          );

        saveAuth(data);
      } catch (err) {
        console.error(err);

        alert("Invalid OTP");
      } finally {
        setLoading(false);
      }
    };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md bg-white border rounded-2xl shadow-sm p-8 space-y-4">
        {mode === "login" ? (
          <>
            <div>
              <h1 className="text-2xl font-bold">
                Welcome Back
              </h1>

              <p className="text-gray-500 mt-1">
                Login using OTP
              </p>
            </div>

            <input
              className="w-full border rounded-lg p-3"
              placeholder="Phone Number"
              value={phoneNumber}
              onChange={(e) =>
                setPhoneNumber(
                  e.target.value
                )
              }
            />

            {!otpSent ? (
              <button
                onClick={
                  handleSendOtp
                }
                disabled={loading}
                className="w-full p-3 rounded-lg bg-blue-600 text-white"
              >
                {loading
                  ? "Sending..."
                  : "Send OTP"}
              </button>
            ) : (
              <>
                <input
                  className="w-full border rounded-lg p-3"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) =>
                    setOtp(
                      e.target.value
                    )
                  }
                />

                <button
                  onClick={
                    handleVerifyOtp
                  }
                  disabled={loading}
                  className="w-full p-3 rounded-lg bg-green-600 text-white"
                >
                  {loading
                    ? "Verifying..."
                    : "Verify OTP"}
                </button>
              </>
            )}

            <div className="text-center text-sm">
              Don't have an account?{" "}
              <button
                onClick={() => {
                  setMode(
                    "register"
                  );
                  setOtpSent(
                    false
                  );
                  setOtp("");
                }}
                className="text-blue-600 font-medium"
              >
                Register
              </button>
            </div>
          </>
        ) : (
          <>
            <div>
              <h1 className="text-2xl font-bold">
                Create Account
              </h1>

              <p className="text-gray-500 mt-1">
                Start managing your
                business
              </p>
            </div>

            <input
              className="w-full border rounded-lg p-3"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) =>
                setFullName(
                  e.target.value
                )
              }
            />

            <input
              className="w-full border rounded-lg p-3"
              placeholder="Business Name"
              value={businessName}
              onChange={(e) =>
                setBusinessName(
                  e.target.value
                )
              }
            />

            <input
              className="w-full border rounded-lg p-3"
              placeholder="Phone Number"
              value={phoneNumber}
              onChange={(e) =>
                setPhoneNumber(
                  e.target.value
                )
              }
            />

            <button
              onClick={
                handleRegister
              }
              disabled={loading}
              className="w-full p-3 rounded-lg bg-blue-600 text-white"
            >
              {loading
                ? "Creating..."
                : "Create Account"}
            </button>

            <div className="text-center text-sm">
              Already have an
              account?{" "}
              <button
                onClick={() => {
                  setMode("login");
                  setOtpSent(
                    false
                  );
                  setOtp("");
                }}
                className="text-blue-600 font-medium"
              >
                Login
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}