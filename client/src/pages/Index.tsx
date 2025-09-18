import React, { useState } from "react";
import Header from "../pages/Header";
import AuthModal from "../components/AuthModal";

const Index: React.FC = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authType, setAuthType] = useState<"login" | "signup">("login");

  const handleOpenAuth = (type: "login" | "signup") => {
    setAuthType(type);
    setIsAuthModalOpen(true);
  };

  return (
    <div className="app">
      <Header onOpenAuth={handleOpenAuth} />
      {isAuthModalOpen && (
        <AuthModal
          type={authType}
          onClose={() => setIsAuthModalOpen(false)}
        />
      )}

      {/* ostatak tvoje stranice */}
      <main className="main-content">
        <h2>Welcome to Magic File Box 🚀</h2>
        <p>Convert your PDFs with ease.</p>
      </main>
    </div>
  );
};

export default Index;
