import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Profile from "./pages/ProfilePage";
import Tools from "./pages/Tools";
import NotFound from "./pages/NotFound";
import Premium from './pages/Premium'
import ConvertPage from './pages/ConvertPage'
import ResetPassword from './pages/resetPassword'
import EditProfilPage from "./pages/EditProfile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/premium" element={<Premium />} />
          <Route path="/convert" element={<ConvertPage />} />
          <Route path="/resetpassword" element={<ResetPassword />} />
          <Route path="/editpage" element={<EditProfilPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
