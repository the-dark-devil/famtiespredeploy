'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
  useClerk,
} from "@clerk/nextjs";

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const active =
    pathname === href || (href !== "/" && pathname?.startsWith(href + "/"));

  return (
    <Link
      href={href}
      className={`nav-link${active ? " active fw-bold" : ""}`}
    >
      {children}
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { signOut } = useClerk();

  if (
    pathname?.startsWith("/login") ||
    pathname?.startsWith("/signup") ||
    pathname?.startsWith("/sign-in") ||
    pathname?.startsWith("/sign-up")
  ) {
    return null;
  }

  const isWorkspacePage =
    pathname === "/dashboard" ||
    pathname === "/create-tree" ||
    pathname === "/view-tree";

  return (
    <header className="navbar navbar-expand-lg bg-white shadow-sm">
      <div className="container">
        <Link href="/" className="navbar-brand fw-bold text-primary fs-3">
          FamTies
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
          aria-controls="navbarMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarMenu">
          <ul className="navbar-nav ms-auto align-items-lg-center" id="menu-items">
            <Show when="signed-out">
              <li className="nav-item">
                <NavLink href="/about">About</NavLink>
              </li>
              <li className="nav-item">
                <NavLink href="/view-tree">See Demo</NavLink>
              </li>
              <li className="nav-item">
                <SignInButton mode="modal">
                  <button type="button" className="btn btn-outline-primary btn-box">
                    Login
                  </button>
                </SignInButton>
              </li>
              <li className="nav-item ms-lg-2">
                <SignUpButton mode="modal">
                  <button type="button" className="btn btn-primary btn-box">
                    Sign Up
                  </button>
                </SignUpButton>
              </li>
            </Show>

            <Show when="signed-in">
              {isWorkspacePage ? (
                <>
                  <li className="nav-item">
                    <NavLink href="/create-tree">Create Tree</NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink href="/view-tree">View Tree</NavLink>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item">
                    <NavLink href="/dashboard">Dashboard</NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink href="/create-tree">Create Tree</NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink href="/view-tree">View Tree</NavLink>
                  </li>
                </>
              )}

              <li className="nav-item ms-lg-2">
                <button
                  type="button"
                  className="btn btn-danger btn-box"
                  onClick={async () => {
                    await signOut();
                    window.location.href = "/";
                  }}
                >
                  Logout
                </button>
              </li>

              <li className="nav-item ms-lg-2 d-flex align-items-center">
                <UserButton />
              </li>
            </Show>
          </ul>
        </div>
      </div>
    </header>
  );
}
