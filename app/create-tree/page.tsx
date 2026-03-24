'use client';

import Navbar from "../components/Navbar";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";

const PAGE_CSS = "/* ===== This CSS is mainly focused for index page ===== */\r\n\r\n/* ===== General ===== */\r\nbody {\r\n  font-family: \"Roboto\", sans-serif;\r\n  background: linear-gradient(135deg, #e9f7ef, #e3f2fd);\r\n  color: #333;\r\n  margin: 0;\r\n  padding: 0;\r\n}\r\n\r\n/* ===== Navbar ===== */\r\n.navbar {\r\n  background-color: #fff !important;\r\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);\r\n  padding: 10px 0;\r\n}\r\n\r\n.navbar-brand {\r\n  font-weight: 700;\r\n  color: #5b8def !important;\r\n}\r\n\r\n.nav-link {\r\n  color: #0f172a !important;\r\n  font-weight: 500;\r\n  transition: 0.3s;\r\n}\r\n\r\n.nav-link:hover,\r\n.nav-link.active {\r\n  color: #5b8def !important;\r\n}\r\n\r\n/* ===== Hero Section ===== */\r\n.hero {\r\n  text-align: center;\r\n  padding: 100px 20px;\r\n}\r\n\r\n.hero h1 {\r\n  font-weight: 700;\r\n  color: #0f172a;\r\n}\r\n\r\n.hero p {\r\n  color: #374151;\r\n  font-size: 1.1rem;\r\n  max-width: 700px;\r\n  margin: 0 auto 30px;\r\n}\r\n\r\n/* ===== Features Section ===== */\r\n.features-section {\r\n  background: #ffffffb0;\r\n  border-radius: 20px;\r\n  margin: 50px auto;\r\n  padding: 60px 20px;\r\n  width: 96%;\r\n  box-shadow: 0 6px 18px rgba(12, 20, 32, 0.05);\r\n}\r\n\r\n.feature-card {\r\n  border: none;\r\n  border-radius: 16px;\r\n  transition: all 0.3s ease;\r\n  background: #f9fafb;\r\n  padding: 25px 15px;\r\n}\r\n\r\n.feature-card:hover {\r\n  transform: translateY(-6px);\r\n  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);\r\n  background: #ffffff;\r\n}\r\n\r\n.feature-card img {\r\n  width: 70px;\r\n  margin-bottom: 15px;\r\n}\r\n\r\n.feature-card h5 {\r\n  font-weight: 600;\r\n  margin-bottom: 10px;\r\n  color: #111827;\r\n}\r\n\r\n.feature-card p {\r\n  color: #6b7280;\r\n  font-size: 0.95rem;\r\n}\r\n\r\n@media (max-width: 768px) {\r\n      .features-section {\r\n        width: 98%;\r\n        padding: 40px 20px;\r\n      }\r\n    }\r\n";

export default function CreateTreePage() {
  const router = useRouter();
  const { userId, isLoaded } = useAuth();
  const [treeName, setTreeName] = useState("e.g. The Rahman Family");
  const [treeDesc, setTreeDesc] = useState("A short note about this tree.");

  useEffect(() => {
    if (isLoaded && !userId) {
      router.push("/login");
    }
  }, [isLoaded, userId, router]);

  if (!isLoaded || !userId) {
    return null;
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />
      <Navbar />

      <main className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card p-4 shadow-sm">
              <h4 className="mb-3">Create Family Tree</h4>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  router.push("/view-tree");
                }}
              >
                <div className="mb-3">
                  <label className="form-label small">Tree Name</label>
                  <input
                    className="form-control"
                    value={treeName}
                    onChange={(e) => setTreeName(e.target.value)}
                    placeholder="e.g. The Rahman Family"
                    required
                    type="text"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label small">Short Description</label>
                  <textarea
                    className="form-control"
                    value={treeDesc}
                    onChange={(e) => setTreeDesc(e.target.value)}
                    placeholder="A short note about this tree."
                    rows={3}
                  />
                </div>
                <button className="btn btn-primary" type="submit">
                  Save &amp; View Tree
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
