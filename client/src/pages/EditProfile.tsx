import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Sparkles, User, Settings, Crown, Zap, Shield, Clock } from "lucide-react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";


export default function ProfilePage() {

    
    const navigate = useNavigate();
    const handleNavigation = (path: string) => {
        navigate(path);
        };

    const handleClick = () => {
        navigate('/profile');
        };


  return (

    <div className="max-w-2xl mx-auto p-6">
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
                  ConvertX
                </h1>
                <p className="text-sm text-muted-foreground">Next-gen file converter</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              className="bg-transparent border-white/20 text-white hover:bg-white/10 hover:text-white"
              onClick={() => navigate("/profile")}
            >
              Back to Home
            </Button>
          </div>
        </div>
      </header>

      <h1 className="text-2xl font-bold mb-6">Profile Settings</h1>
       
      <Tabs defaultValue="edit-profile" className="w-full">
        <TabsList className="grid grid-cols-4 mb-4">
          <TabsTrigger value="edit-profile">Edit Profile</TabsTrigger>
          <TabsTrigger value="privacy">Privacy</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="change-password">Change Password</TabsTrigger>
        </TabsList>

        {/* Edit Profile */}
        <TabsContent value="edit-profile">
          <div className="space-y-4">
            <Input placeholder="Full Name" />
            <Input placeholder="Last Name" />
            <Input placeholder="Email" type="email" />
            <Input placeholder="Username" />
            <Button>Save Changes</Button>
          </div>
        </TabsContent>

        {/* Privacy Settings */}
        <TabsContent value="privacy">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Show profile publicly</Label>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <Label>Show activity status</Label>
              <Switch />
            </div>
            <Button>Save Privacy Settings</Button>
          </div>
        </TabsContent>

        {/* Notification Settings */}
        <TabsContent value="notifications">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Email Notifications</Label>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <Label>Push Notifications</Label>
              <Switch />
            </div>
            <Button>Save Notification Settings</Button>
          </div>
        </TabsContent>

        {/* Change Password */}
        <TabsContent value="change-password">
          <div className="space-y-4">
            <Input placeholder="Current Password" type="password" />
            <Input placeholder="New Password" type="password" />
            <Input placeholder="Confirm New Password" type="password" />
            <Button>Change Password</Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
