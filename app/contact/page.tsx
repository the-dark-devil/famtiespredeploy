'use client';

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const PAGE_CSS = ":root {\r\n      --bg: #f7f9fb;\r\n      --card: #ffffff;\r\n      --muted: #6b7280;\r\n      --accent: #5b8def;\r\n      --radius: 14px;\r\n      --max-width: 980px;\r\n    }\r\n\r\n    * { box-sizing: border-box; }\r\n    body {\r\n      margin: 0;\r\n      font-family: 'Roboto', sans-serif;\r\n      background: var(--bg);\r\n      color: #0f172a;\r\n      line-height: 1.6;\r\n    }\r\n\r\n    header {\r\n      background: linear-gradient(90deg, rgba(91,141,239,0.12), rgba(91,141,239,0.04));\r\n      padding: 18px 24px;\r\n      display: flex;\r\n      align-items: center;\r\n      justify-content: space-between;\r\n      border-bottom: 1px solid rgba(15,23,42,0.04);\r\n    }\r\n\r\n    .logo {\r\n      display: flex;\r\n      align-items: center;\r\n      gap: 12px;\r\n      text-decoration: none;\r\n      color: inherit;\r\n    }\r\n\r\n    .logo-mark {\r\n      width: 44px;\r\n      height: 44px;\r\n      border-radius: 10px;\r\n      background: var(--accent);\r\n      display: flex;\r\n      align-items: center;\r\n      justify-content: center;\r\n      color: #fff;\r\n      font-weight: 700;\r\n    }\r\n\r\n    .logo-text {\r\n      font-size: 18px;\r\n      font-weight: 500;\r\n    }\r\n\r\n    nav a {\r\n      margin-left: 18px;\r\n      text-decoration: none;\r\n      color: var(--muted);\r\n      font-weight: 500;\r\n    }\r\n\r\n    main {\r\n      max-width: var(--max-width);\r\n      margin: 28px auto;\r\n      padding: 0 20px;\r\n    }\r\n\r\n    .hero {\r\n      background: linear-gradient(180deg, rgba(91,141,239,0.06), rgba(91,141,239,0.02));\r\n      border-radius: var(--radius);\r\n      padding: 32px;\r\n      text-align: center;\r\n      box-shadow: 0 6px 18px rgba(12,20,32,0.04);\r\n    }\r\n\r\n    .hero h1 {\r\n      font-size: 26px;\r\n      font-weight: 600;\r\n      margin-bottom: 8px;\r\n    }\r\n\r\n    .hero p {\r\n      color: var(--muted);\r\n      font-size: 16px;\r\n    }\r\n\r\n    .contact-section {\r\n      background: var(--card);\r\n      border-radius: var(--radius);\r\n      box-shadow: 0 8px 28px rgba(12,20,32,0.04);\r\n      padding: 28px;\r\n      margin-top: 22px;\r\n    }\r\n\r\n    .contact-section h2 {\r\n      font-size: 20px;\r\n      font-weight: 500;\r\n      margin-bottom: 12px;\r\n    }\r\n\r\n    .contact-section p {\r\n      color: #374151;\r\n      margin-bottom: 14px;\r\n    }\r\n\r\n    form {\r\n      display: flex;\r\n      flex-direction: column;\r\n      gap: 14px;\r\n    }\r\n\r\n    input, textarea {\r\n      padding: 12px;\r\n      border-radius: 8px;\r\n      border: 1px solid #d1d5db;\r\n      font-family: 'Roboto', sans-serif;\r\n      font-size: 14px;\r\n    }\r\n\r\n    button {\r\n      padding: 12px;\r\n      background: var(--accent);\r\n      color: #fff;\r\n      border: none;\r\n      border-radius: 8px;\r\n      font-size: 16px;\r\n      font-weight: 500;\r\n      cursor: pointer;\r\n      transition: background 0.3s;\r\n    }\r\n\r\n    button:hover { background: #4672d9; }\r\n\r\n    footer {\r\n      background: #fff;\r\n      padding: 18px;\r\n      margin-top: 28px;\r\n      border-radius: 12px;\r\n      text-align: center;\r\n      font-weight: 400;\r\n      color: var(--muted);\r\n      box-shadow: 0 6px 18px rgba(12,20,32,0.03);\r\n    }";

export default function ContactPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />
      <Navbar />
      <main>
        <section className="hero">
          <h1>Contact Us</h1>
          <p>Have questions or suggestions? We'd love to hear from you.</p>
        </section>

        <section className="contact-section">
          <h2>Send Us a Message</h2>
          <form onSubmit={(e) => e.preventDefault()}>
            <input name="name" placeholder="Your Name" required type="text" />
            <input name="email" placeholder="Your Email" required type="email" />
            <input name="subject" placeholder="Subject" required type="text" />
            <textarea
              name="message"
              placeholder="Your Message"
              required
              rows={5}
            />
            <button type="submit">Send Message</button>
          </form>
          <h2 style={{ marginTop: 24 }}>Other Ways to Reach Us</h2>
          <p>
            Email:
            <a href="mailto:support@famties.example">support@famties.example</a>
          </p>
          <p>Phone: +880 1234 567 890</p>
          <p>Address: FamTies, Dhaka, Bangladesh</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
