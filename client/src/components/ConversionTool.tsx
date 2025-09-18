import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ConversionToolProps {
  title: string;
  description: string;
  icon: LucideIcon;
  colorType: "pdf" | "word" | "excel" | "powerpoint" | "image" | "audio";
  isNew?: boolean;
  onClick?: () => void;
}

const colorMap = {
  pdf: "bg-gradient-to-br from-red-500 to-orange-500 text-white shadow-lg shadow-red-500/25",
  word: "bg-gradient-to-br from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/25", 
  excel: "bg-gradient-to-br from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25",
  powerpoint: "bg-gradient-to-br from-orange-500 to-yellow-500 text-white shadow-lg shadow-orange-500/25",
  image: "bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25",
  audio: "bg-gradient-to-br from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/25",
};

export function ConversionTool({ 
  title, 
  description, 
  icon: Icon, 
  colorType,
  isNew = false,
  onClick 
}: ConversionToolProps) {
  return (
    <Card 
      className="group cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-border/20 backdrop-blur-md bg-card/50 hover:bg-card/80 overflow-hidden relative"
      onClick={onClick}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <CardHeader className="pb-4 relative z-10">
        <div className="flex items-start justify-between mb-3">
          <div className={cn(
            "p-3 rounded-2xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-3",
            colorMap[colorType]
          )}>
            <Icon className="h-6 w-6" />
          </div>
          {isNew && (
            <Badge className="text-xs px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 shadow-lg animate-pulse">
              New!
            </Badge>
          )}
        </div>
        <CardTitle className="text-lg font-bold leading-tight text-foreground group-hover:text-accent transition-colors duration-300">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0 relative z-10">
        <CardDescription className="text-sm text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
          {description}
        </CardDescription>
      </CardContent>
    </Card>
  );
}