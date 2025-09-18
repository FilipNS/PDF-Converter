// src/service/authService.ts
import { createJWT } from "../src/lib/jwtUtils";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";

export type User = {
  id: number;
  email: string;
  name: string;
  password?: string; // samo interno
};



// Mock baza korisnika
const MOCK_USERS: User[] = [
  {
    id: 1,
    email: "admin@test.com",
    password: "password123",
    name: "Profile",
    
  },
];

type AuthResult = 
  | { success: true; token: string; user: Omit<User, "password"> }
  | { success: false; error: string };

export const authService = {
  login: (email: string, password: string): Promise<AuthResult> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = MOCK_USERS.find(u => u.email === email && u.password === password);
        if (user) {
          const payload = {
            id: user.id,
            email: user.email,
            name: user.name,
            exp: Math.floor(Date.now() / 1000) + 24 * 60 * 60, // 24h
          };
          const token = createJWT(payload);
          resolve({
            success: true,
            token,
            user: { id: user.id, email: user.email, name: user.name },
          });
        } else {
          resolve({ success: false, error: "Neispravni kredencijali" });
        }
      }, 500); // simulacija async poziva
    });
  },

  signup: (name: string, email: string, password: string): Promise<AuthResult> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Provera da li korisnik već postoji
        const existingUser = MOCK_USERS.find(u => u.email === email);
        if (existingUser) {
          resolve({ success: false, error: "Korisnik sa tim email-om već postoji" });
          return;
        }

        const newUser: User = {
          id: Date.now(),
          email,
          password,
          name,
        };
        MOCK_USERS.push(newUser);

        const payload = {
          id: newUser.id,
          email: newUser.email,
          name: newUser.name,
          exp: Math.floor(Date.now() / 1000) + 24 * 60 * 60, // 24h
        };
        const token = createJWT(payload);

        resolve({
          success: true,
          token,
          user: { id: newUser.id, email: newUser.email, name: newUser.name },
        });
      }, 500);
    });
  },
};
