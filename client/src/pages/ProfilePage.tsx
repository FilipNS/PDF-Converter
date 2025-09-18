import { Sparkles, User, Settings, Crown, Zap, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";

const Profile = () => {
  
    const navigate = useNavigate();
    const handleNavigation = (path: string) => {
        navigate(path);
        };

    const handleClick = () => {
        navigate('/');
      };

      

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(263_70%_50%_/_0.1),_transparent_50%)]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse" />

      {/* Header */}
      <header className="backdrop-blur-xl bg-card/30 border-b border-border/20 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-2xl shadow-lg shadow-purple-500/25">
                <Sparkles className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Profile
                </h1>
                <p className="text-sm text-muted-foreground">Next-gen file converter</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              className="bg-transparent border-white/20 text-white hover:bg-white/10 hover:text-white"
              onClick={() => navigate("/")}
            >
              Back to Home
            </Button>
         
                <Button 
                  onClick={() => navigate("/editpage")} 
                  variant="outline" 
                  className="bg-transparent border-white/20 text-white hover:bg-white/10 hover:text-white"
                >
                  Settings
             </Button>
          </div>
        </div>
      </header>

      {/* Profile Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Profile Header */}
          <div className="text-center mb-12">
            <div className="relative inline-block mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-xl shadow-purple-500/25">
                <User className="h-12 w-12 text-white" />
              </div>
              <div className="absolute -top-2 -right-2 p-2 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full">
                <Crown className="h-4 w-4 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Welcome back!</h1>
            <p className="text-xl text-muted-foreground">john.doe@example.com</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="bg-card/50 backdrop-blur-md border-border/20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Zap className="h-5 w-5 text-yellow-500" />
                  Conversions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">1,247</div>
                <p className="text-sm text-muted-foreground">Files converted</p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur-md border-border/20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Clock className="h-5 w-5 text-blue-500" />
                  Time Saved
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">42h</div>
                <p className="text-sm text-muted-foreground">Processing time</p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur-md border-border/20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Shield className="h-5 w-5 text-green-500" />
                  Plan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Pro</div>
                <p className="text-sm text-muted-foreground">Premium features</p>
                <Button onClick={() => navigate("/premium")}>Premium</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;