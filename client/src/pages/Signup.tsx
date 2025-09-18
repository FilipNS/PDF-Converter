import React, { useState } from "react";
import { createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider, appleProvider } from "../firebase/firebaseConfig";

const Signup: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      console.log("User registered!");
    } catch (error) {
      console.error(error);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      console.log("Google signup success!");
    } catch (error) {
      console.error(error);
    }
  };

  const handleAppleSignup = async () => {
    try {
      await signInWithPopup(auth, appleProvider);
      console.log("Apple signup success!");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Signup</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleSignup}>Signup</button>

      <hr />

      <button onClick={handleGoogleSignup}>Signup with Google</button>
      <button onClick={handleAppleSignup}>Signup with Apple</button>
    </div>
  );
};

export default Signup;
