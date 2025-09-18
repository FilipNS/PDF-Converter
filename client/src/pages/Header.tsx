import React, { useEffect, useState } from "react";
import { auth } from "../firebase/firebase";
import { onAuthStateChanged, signOut, User } from "firebase/auth";

interface HeaderProps {
  onOpenAuth: (type: "login" | "signup") => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenAuth }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return (
    <header className="header">
      <div className="header-left">
        <h1 className="logo">Magic File Box</h1>
      </div>

      <div className="header-right">
        {!user ? (
          <>
            <button className="login-btn" onClick={() => onOpenAuth("login")}>
              Login
            </button>
            <button className="signup-btn" onClick={() => onOpenAuth("signup")}>
              Sign Up
            </button>
          </>
        ) : (
          <>
            <span className="profile-name">
              {user.displayName || user.email}
            </span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
