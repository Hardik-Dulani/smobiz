// src/services/authService.js
import { apiFetch } from "./api";

export const requestOtp = (data) => {
  return apiFetch("/auth/send-otp", {
    method: "POST",
    body: JSON.stringify({
      payload: {
        phone_number: data.phoneNumber,
        business_name: data.businessName,
        name: data.name,
        email: data.email || null,
      },
    }),
  });
};

export const verifyOtp = (data) => {
  return apiFetch("/auth/verify-otp", {
    method: "POST",
    body: JSON.stringify({
      payload: {
        phone_number: data.phoneNumber,
        business_name: data.businessName,
        name: data.name,
        email: data.email || null,
        otp: data.otp,
      },
    }),
  });
};

/*
|--------------------------------------------------------------------------
| REGISTER
|--------------------------------------------------------------------------
*/

export const registerUser = (payload) => {
  return apiFetch("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
};

/*
|--------------------------------------------------------------------------
| LOGIN OTP
|--------------------------------------------------------------------------
*/
export const requestLoginOtp = (
  phoneNumber
) => {
  return apiFetch(
    "/auth/login/request-otp",
    {
      method: "POST",
      body: JSON.stringify({
        phone_number: phoneNumber,
      }),
    }
  );
};

export const verifyLoginOtp = (
  phoneNumber,
  otp
) => {
  return apiFetch(
    "/auth/login/verify-otp",
    {
      method: "POST",
      body: JSON.stringify({
        phone_number: phoneNumber,
        otp,
      }),
    }
  );
};