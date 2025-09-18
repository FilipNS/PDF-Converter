// src/pages/AuthPage.tsx
"use client";

import React, { useState } from "react";
import { useAuth } from "../auth/authContext";

const AuthPage = () => {
  const { login, signup } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    let success = false;

    if (isLogin) {
      success = await login(email, password);
    } else {
      success = await signup(name, email, password);
    }

    if (!success) {
      setError("Neuspešna prijava/registracija");
    }
  };

  // Mock Google / Apple signup
  const handleOAuthLogin = async (provider: "google" | "apple") => {
    // Ovo je mock, možeš integrisati pravi OAuth kasnije
    const oauthUser = {
      name: provider === "google" ? "Google User" : "Apple User",
      email: provider === "google" ? "google@test.com" : "apple@test.com",
      password: "oauthpassword",
    };
    const success = await signup(oauthUser.name, oauthUser.email, oauthUser.password);
    if (!success) setError("OAuth prijava neuspešna");
  };

  return (
    <div className="auth-container">
      <h2>{isLogin ? "Login" : "Sign Up"}</h2>
      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        )}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">{isLogin ? "Login" : "Sign Up"}</button>
      </form>
      {error && <p className="error">{error}</p>}
      <p onClick={() => setIsLogin(!isLogin)} style={{ cursor: "pointer" }}>
        {isLogin ? "Nemate nalog? Registrujte se" : "Već imate nalog? Login"}
      </p>

      <hr />
      <button onClick={() => handleOAuthLogin("google")}>Login with Google</button>
      <button onClick={() => handleOAuthLogin("apple")}>Login with Apple</button>
    </div>
  );
};

export default AuthPage;
