import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const PAGE_CSS = "/* ===== This CSS is mainly focused for index page ===== */\r\n\r\n/* ===== General ===== */\r\nbody {\r\n  font-family: \"Roboto\", sans-serif;\r\n  background: linear-gradient(135deg, #e9f7ef, #e3f2fd);\r\n  color: #333;\r\n  margin: 0;\r\n  padding: 0;\r\n}\r\n\r\n/* ===== Navbar ===== */\r\n.navbar {\r\n  background-color: #fff !important;\r\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);\r\n  padding: 10px 0;\r\n}\r\n\r\n.navbar-brand {\r\n  font-weight: 700;\r\n  color: #5b8def !important;\r\n}\r\n\r\n.nav-link {\r\n  color: #0f172a !important;\r\n  font-weight: 500;\r\n  transition: 0.3s;\r\n}\r\n\r\n.nav-link:hover,\r\n.nav-link.active {\r\n  color: #5b8def !important;\r\n}\r\n\r\n/* ===== Hero Section ===== */\r\n.hero {\r\n  text-align: center;\r\n  padding: 100px 20px;\r\n}\r\n\r\n.hero h1 {\r\n  font-weight: 700;\r\n  color: #0f172a;\r\n}\r\n\r\n.hero p {\r\n  color: #374151;\r\n  font-size: 1.1rem;\r\n  max-width: 700px;\r\n  margin: 0 auto 30px;\r\n}\r\n\r\n/* ===== Features Section ===== */\r\n.features-section {\r\n  background: #ffffffb0;\r\n  border-radius: 20px;\r\n  margin: 50px auto;\r\n  padding: 60px 20px;\r\n  width: 96%;\r\n  box-shadow: 0 6px 18px rgba(12, 20, 32, 0.05);\r\n}\r\n\r\n.feature-card {\r\n  border: none;\r\n  border-radius: 16px;\r\n  transition: all 0.3s ease;\r\n  background: #f9fafb;\r\n  padding: 25px 15px;\r\n}\r\n\r\n.feature-card:hover {\r\n  transform: translateY(-6px);\r\n  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);\r\n  background: #ffffff;\r\n}\r\n\r\n.feature-card img {\r\n  width: 70px;\r\n  margin-bottom: 15px;\r\n}\r\n\r\n.feature-card h5 {\r\n  font-weight: 600;\r\n  margin-bottom: 10px;\r\n  color: #111827;\r\n}\r\n\r\n.feature-card p {\r\n  color: #6b7280;\r\n  font-size: 0.95rem;\r\n}\r\n\r\n@media (max-width: 768px) {\r\n      .features-section {\r\n        width: 98%;\r\n        padding: 40px 20px;\r\n      }\r\n    }\r\n";

export default async function DashboardPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/login");
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />
      <Navbar />

      <main className="container py-5">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card p-4 shadow-sm">
              <h6 className="mb-1">My Trees</h6>
              <p className="small text-muted">You have 1 tree — click to open.</p>
              <a href="/view-tree" className="stretched-link" />
            </div>
          </div>

          <div className="col-md-8">
            <div className="card p-4 shadow-sm">
              <h5>Recent Activity</h5>
              <p className="text-muted small">
                No activity yet. Add family members to get started.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
