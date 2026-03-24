'use client';

import Link from "next/link";
import { SignIn } from "@clerk/nextjs";

const PAGE_CSS = "/* ===== Global Styles ===== */\r\nbody {\r\n  font-family: \"Poppins\", sans-serif;\r\n  background: linear-gradient(135deg, #eef4ff, #f7fbff);\r\n  margin: 0;\r\n  padding: 0;\r\n}\r\n\r\n.auth-container {\r\n  max-width: 420px;\r\n  margin: 80px auto;\r\n  background: #ffffff;\r\n  padding: 40px;\r\n  border-radius: 24px;\r\n  box-shadow: 0 8px 20px rgba(0,0,0,0.08);\r\n}\r\n\r\n.auth-title {\r\n  font-size: 28px;\r\n  font-weight: 700;\r\n  text-align: center;\r\n  margin-bottom: 10px;\r\n  color: #1d4ed8;\r\n}\r\n\r\n.auth-subtitle {\r\n  text-align: center;\r\n  color: #555;\r\n  margin-bottom: 25px;\r\n}\r\n\r\n.auth-input {\r\n  width: 100%;\r\n  padding: 14px 16px;\r\n  border-radius: 14px;\r\n  border: 1px solid #dbe1f0;\r\n  margin-bottom: 16px;\r\n  font-size: 16px;\r\n}\r\n\r\n.auth-btn {\r\n  width: 100%;\r\n  background: #1d4ed8;\r\n  color: #fff;\r\n  padding: 14px;\r\n  border-radius: 14px;\r\n  border: none;\r\n  font-size: 18px;\r\n  cursor: pointer;\r\n  transition: 0.3s;\r\n  font-weight: 600;\r\n  margin-top: 15px;\r\n}\r\n\r\n.auth-btn:hover {\r\n  background: #153ea8;\r\n}\r\n\r\n.auth-forgot{\r\n  text-align: center;\r\n  margin-top: 15px;\r\n  color: #444;\r\n}\r\n\r\n.auth-forgot a {\r\n  color: #1d4ed8;\r\n  text-decoration: none;\r\n  font-weight: 600;\r\n}\r\n\r\n.auth-footer-text {\r\n  text-align: center;\r\n  margin-top: 15px;\r\n  color: #444;\r\n}\r\n\r\n.auth-footer-text a {\r\n  color: #1d4ed8;\r\n  text-decoration: none;\r\n  font-weight: 600;\r\n}\r\n\r\n.error-message {\r\n  background: #ffe5e5;\r\n  color: #d10000;\r\n  padding: 10px;\r\n  border-radius: 10px;\r\n  margin-bottom: 12px;\r\n  display: none;\r\n}\r\n";

export default function LoginPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />
      <div className="auth-container">
        <h2 className="auth-title">Welcome Back</h2>
        <p className="auth-subtitle">Login to your FamTies Account</p>
        <SignIn
          appearance={{
            elements: {
              card: "shadow-none bg-transparent",
              headerTitle: "hidden",
              headerSubtitle: "hidden",
              socialButtonsBlockButton: "rounded-xl",
              formButtonPrimary: "rounded-xl bg-[#1d4ed8] hover:bg-[#153ea8]",
              formFieldInput: "rounded-xl border border-[#dbe1f0]",
            },
          }}
        />
        <p className="auth-forgot">
          <a href="#">Forgot Password?</a>
        </p>
        <p className="auth-footer-text">
          Don't have an account? <Link href="/signup">Sign Up</Link>
        </p>
      </div>
    </>
  );
}
