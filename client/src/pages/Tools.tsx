import { Sparkles, Settings, Zap, ArrowLeft, CheckCircle, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";

const Tools = () => {

 
    const navigate = useNavigate();
    const handleNavigation = (path: string) => {
        navigate(path);
        };

      const handlePremiumClick = () => {
        navigate("/premium");
      };

  const tools = [
    {
      id: 1,
      name: "PDF Tools",
      description: "Convert, merge, split PDF files",
      icon: "📄",
      category: "Document",
      isPremium: false,
      isActive: true
    },
    {
      id: 2,
      name: "Word Converter",
      description: "Convert DOCX to various formats",
      icon: "📝",
      category: "Document",
      isPremium: false,
      isActive: true
    },
    {
      id: 3,
      name: "Excel Tools",
      description: "Convert and manipulate Excel files",
      icon: "📊",
      category: "Spreadsheet",
      isPremium: false,
      isActive: false
    },
    {
      id: 4,
      name: "PowerPoint Converter",
      description: "Convert presentations to multiple formats",
      icon: "🎤",
      category: "Presentation",
      isPremium: true,
      isActive: false
    },
    {
      id: 5,
      name: "Image Converter",
      description: "Convert between image formats",
      icon: "🖼️",
      category: "Image",
      isPremium: false,
      isActive: true
    },
    {
      id: 6,
      name: "Audio Converter",
      description: "Convert audio files and formats",
      icon: "🎵",
      category: "Audio",
      isPremium: true,
      isActive: false
    },
    {
      id: 7,
      name: "Video Converter",
      description: "Convert video files and formats",
      icon: "🎬",
      category: "Video",
      isPremium: true,
      isActive: false
    },
    {
      id: 8,
      name: "Text Extractor",
      description: "Extract text from various file types",
      icon: "📖",
      category: "Text",
      isPremium: false,
      isActive: true
    }
  ];



  const categories = ["All", "Document", "Image", "Audio", "Video", "Spreadsheet", "Presentation", "Text"];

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
              <Button 
                variant="ghost" 
                size="icon"
                className="text-muted-foreground hover:text-foreground"
                onClick={() => navigate("/")}
              >
                <ArrowLeft  className="h-5 w-5" />
              </Button>
              <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-2xl shadow-lg shadow-purple-500/25">
                <Settings className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Tool Management
                </h1>
                <p className="text-sm text-muted-foreground">Activate and manage your conversion tools</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
                <CheckCircle className="h-3 w-3 mr-1" />
                5 Active
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-8">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                size="sm"
                className={category === "All" ? "" : "bg-transparent border-border/20 hover:bg-accent/50 bg-gradient-to-br from-purple-500 to-pink-500"}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Tools Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <Card key={tool.id} className="bg-card/50 backdrop-blur-md border-border/20 hover:shadow-lg transition-all duration-300 ">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl ">{tool.icon}</div>
                      <div>
                        <CardTitle className="text-lg flex items-center gap-2 ">
                          {tool.name}
                          {tool.isPremium && (
                            <Badge variant="secondary" className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 border-purple-500/20">
                              <Lock className="h-3 w-3 mr-1" />
                              Pro
                            </Badge>
                          )}
                        </CardTitle>
                        <Badge variant="outline" className="text-xs mt-1 bg-gradient-to-br from-purple-500 to-pink-500">
                          {tool.category}
                        </Badge>
                      </div>
                    </div>
                    <Switch 
                      checked={tool.isActive}
                      disabled={tool.isPremium}
                      className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-purple-500 data-[state=checked]:to-pink-500"
                    />
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm text-muted-foreground mb-4">
                    {tool.description}
                  </CardDescription>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      {tool.isActive ? (
                        <>
                          <CheckCircle className="h-3 w-3 text-green-500 " />
                          <Button className="bg-gradient-to-br from-purple-500 to-pink-500" onClick={() => navigate('/convert')}>Active</Button>

                        </>
                      ) : tool.isPremium ? (
                        <>
                          <Lock className="h-3 w-3 text-muted-foreground" />
                          Requires Pro
                        </>
                      ) : (
                        <>
                          <div className="h-3 w-3 rounded-full bg-muted-foreground/20" />
                          Inactive
                        </>
                      )}
                         <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    
                  </div>
                    </div>
                    {tool.isPremium && !tool.isActive && (
                      <Button 
                      onClick={() => navigate('/premium')}
                        size="sm" 
                        variant="outline"
                        className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-purple-500/20 text-purple-300 hover:from-purple-500/20 hover:to-pink-500/20"
                      >
                        Upgrade
                      </Button>
                    )}
                  </div>
               
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Upgrade Section */}
          <Card className="mt-12 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-purple-500/20">
            <CardHeader className="text-center pb-4">
              <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                <Zap className="h-6 w-6 text-yellow-500" />
                Unlock All Tools
              </CardTitle>
              <CardDescription className="text-lg">
                Get access to premium conversion tools and unlimited usage
              </CardDescription>
            </CardHeader>
           <CardContent className="text-center z-10">
            <Button
              onClick={() => {
                console.log("Clicked")
                navigate("/premium")
              }}
              size="lg"
              className="relative z-20 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg shadow-purple-500/25"
            >
              Upgrade to Pro
            </Button>
          </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Tools;