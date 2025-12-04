"use client";

import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function Header() {
  const { user, loading, signOut } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSignIn = async () => {
    if (!auth) {
      alert("Firebase Auth is not configured. Please set up Firebase credentials.");
      return;
    }

    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Sign in error:", error);
      alert("Failed to sign in. Please try again.");
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      setDropdownOpen(false);
    } catch (error) {
      console.error("Sign out error:", error);
      alert("Failed to sign out. Please try again.");
    }
  };

  const getInitials = (displayName: string | null, email: string | null) => {
    if (displayName) {
      const names = displayName.split(" ");
      if (names.length >= 2) {
        return `${names[0][0]}${names[1][0]}`.toUpperCase();
      }
      return displayName[0].toUpperCase();
    }
    if (email) {
      return email[0].toUpperCase();
    }
    return "U";
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo/Name */}
        <div className="flex items-center gap-0.5">
          {/* Desktop Logo */}
          <a href="/" className="hidden md:flex items-center gap-0.5">
            <div className="aspect-[149/179] h-8 relative shrink-0">
              <img
                alt="Tenderbug Logo"
                src="/logo_tenderbug.png"
                className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
              />
            </div>
            <p className="font-bold leading-normal text-[22px] text-black whitespace-pre shrink-0">
              Tenderbug
            </p>
          </a>
          {/* Mobile Logo */}
          <a href="/" className="flex md:hidden items-center gap-0.5">
            <div className="h-[18px] w-[14.983px] relative shrink-0">
              <img
                alt="Tenderbug Logo"
                src="/logo_tenderbug.png"
                className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
              />
            </div>
            <p className="font-bold leading-normal text-[13px] text-black whitespace-pre shrink-0">
              Tenderbug
            </p>
          </a>
        </div>

        {/* Right side: Auth UI */}
        <div className="flex items-center">
          {loading ? (
            <div className="h-8 w-8 animate-pulse rounded-full bg-gray-200" />
          ) : user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 rounded-full p-1 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-300"
                aria-label="User menu"
              >
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || "User"}
                    className="h-8 w-8 rounded-full"
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-500 text-sm font-medium text-white">
                    {getInitials(user.displayName, user.email)}
                  </div>
                )}
                <span className="hidden text-sm text-gray-700 sm:block">
                  {user.displayName || user.email?.split("@")[0] || "User"}
                </span>
                <svg
                  className={`h-4 w-4 text-gray-500 transition-transform ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5">
                  <div className="py-1">
                    <a
                      href="#"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={(e) => {
                        e.preventDefault();
                        setDropdownOpen(false);
                        // TODO: Navigate to My Box
                      }}
                    >
                      My Box
                    </a>
                    <a
                      href="#"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={(e) => {
                        e.preventDefault();
                        setDropdownOpen(false);
                        // TODO: Navigate to Account Settings
                      }}
                    >
                      Account Settings
                    </a>
                    <hr className="my-1" />
                    <button
                      onClick={handleSignOut}
                      className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}


