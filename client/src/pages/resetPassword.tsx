
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/use-toast';
import { ArrowLeft, Mail, Loader2 } from 'lucide-react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    // Validacija email-a
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast ({
        title: "Invalid Email",
        description: "Please enter a valid email address",
        variant: "destructive"
      })
      setError("Please enter a valid email address");
      setLoading(false);
      return;
    }

    try {
      // Simulacija slanja reset email-a
      console.log("Send reset email:", email);
      
      // U stvarnoj aplikaciji, ukloni ovu simulaciju i koristi:
      // await sendPasswordResetEmail(auth, email);
      
      // Simulacija delay-a
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMessage("✅ Link for reset your password send to your email!");
      setEmail(""); // Obriši email polje nakon uspešnog slanja
    } catch (err) {
      console.error("Reset password error:", err);
      
      // Prilagodi poruke grešaka
      if (err.code === 'auth/user-not-found') {
        setError("User with this email address does not exist");
      } else if (err.code === 'auth/invalid-email') {
        setError("invalid email addres");
      } else if (err.code === 'auth/too-many-requests') {
        setError("Too many requests. Try again later");
      } else {
        setError("An error occurred. Try again later");
      }
      toast ({
        title: "Error",
        description: error || "An error occurred. Try again later",
        variant: "destructive"
      })
    } finally {
      setLoading(false);
    }
  };
  const navigate = useNavigate();
  const handleNavigation = (path: string) => {
      
      navigate(path);
    };

  const handleBackToLogin = () => {
    console.log("/login");
    // U stvarnoj aplikaciji koristiti react-router navigation
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Reset password
          </h1>
          <p className="text-gray-600 text-sm">
             Enter your details to send code for reset password.
          </p>
        </div>

        {/* Form */}
        <div className="space-y-6 ">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email address
            </label>
            <input
              id="email"
              type="email"
              placeholder="primer@email.com"
              className="w-full px-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200 text-black"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <button 
            onClick={handleReset}
            disabled={loading || !email.trim()}
            className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300 text-white font-medium py-3 px-4 rounded-md transition duration-200 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Šalje se...
              </>
            ) : (
              <>
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Send reset link
              </>
            )}
          </button>
        </div>

        {/* Messages */}
        {message && (
          <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-md">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-green-700 text-sm font-medium">{message}</p>
            </div>
          </div>
        )}

        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-red-700 text-sm font-medium">{error}</p>
            </div>
          </div>
        )}

        {/* Back to Login */}
        <div className="mt-8 text-center">
          <Button
            onClick={() => navigate('/login')}
            className="inline-flex items-center text-white-600 hover:text-white-500 font-medium text-sm transition duration-200"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Log in
          </Button>
        </div>

        {/* Help text */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            Didn't get an email? Please check your spam folder or try again in a few minutes.
          </p>
        </div>
      </div>
    </div>
  );
};