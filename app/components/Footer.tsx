import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="container">
        <div className="row gy-4">
          <div className="col-md-4 footer-section">
            <h5>About</h5>
            <p>
              FamTies helps families preserve their stories, memories, and
              connections for future generations.
            </p>
          </div>
          <div className="col-md-4 footer-section">
            <h5>Quick Links</h5>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms &amp; Conditions</Link>
          </div>
          <div className="col-md-4 footer-section">
            <h5>Contact</h5>
            <p>
              Email: <a href="mailto:support@famTies.com">support@famTies.com</a>
            </p>
            <p>Follow us:</p>
            <div className="d-flex justify-content-center justify-content-md-start gap-3">
              <a href="#" aria-label="Facebook">
                <i className="bi bi-facebook fs-5" />
              </a>
              <a href="#" aria-label="Twitter">
                <i className="bi bi-twitter fs-5" />
              </a>
              <a href="#" aria-label="Instagram">
                <i className="bi bi-instagram fs-5" />
              </a>
            </div>
          </div>
        </div>
        <hr />
        <p className="copy">&copy; {year} FamTies. All rights reserved.</p>
      </div>
    </footer>
  );
}
