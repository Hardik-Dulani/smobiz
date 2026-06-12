import { useState } from "react";
import { registerUser } from "../../services/authService";

export default function AuthPage({ onLogin }) {
  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleSubmit = async () => {
  try {
    const data = await registerUser({
      full_name: fullName,
      business_name: businessName,
      phone_number: phoneNumber,
    });

    console.log("AUTH RESPONSE", data);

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

    onLogin();
  } catch (err) {
    console.error("REGISTER ERROR", err);
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md border rounded-xl p-6 space-y-4">
        <h1 className="text-xl font-bold">
          Create Account
        </h1>

        <input
          className="w-full border rounded p-3"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) =>
            setFullName(e.target.value)
          }
        />

        <input
          className="w-full border rounded p-3"
          placeholder="Business Name"
          value={businessName}
          onChange={(e) =>
            setBusinessName(e.target.value)
          }
        />

        <input
          className="w-full border rounded p-3"
          placeholder="Phone Number"
          value={phoneNumber}
          onChange={(e) =>
            setPhoneNumber(e.target.value)
          }
        />

        <button
          onClick={handleSubmit}
          className="w-full p-3 rounded bg-blue-600 text-white"
        >
          Continue
        </button>
      </div>
    </div>
  );
}