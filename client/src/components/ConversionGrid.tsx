import { ConversionTool } from "./ConversionTool";
import { 
  FileText, 
  Scissors, 
  Archive, 
  FileIcon,
  Presentation,
  Sheet,
  Image,
  Camera,
  PenTool,
  Droplets,
  RotateCw,
  Globe,
  Unlock,
  Shield,
  FolderOpen,
  FileCheck,
  Wrench,
  Hash,
  Scan,
  Eye,
  BarChart3,
  Eraser,
  Crop,
  Workflow,
  ArrowRight
} from "lucide-react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";

const conversionTools = [
  {
    title: "Merge PDF",
    description: "Combine PDFs in the order you want with the easiest PDF merger available.",
    icon: FileText,
    colorType: "pdf" as const,
  },
  {
    title: "Split PDF", 
    description: "Separate one page or a whole set for easy conversion into independent PDF files.",
    icon: Scissors,
    colorType: "pdf" as const,
  },
  {
    title: "Compress PDF",
    description: "Reduce file size while optimizing for maximal PDF quality.",
    icon: Archive,
    colorType: "pdf" as const,
  },
  {
    title: "PDF to Word",
    description: "Easily convert your PDF files into easy to edit DOC and DOCX documents. The converted WORD document is almost 100% accurate.",
    icon: FileIcon,
    colorType: "word" as const,
  },
  {
    title: "PDF to PowerPoint",
    description: "Turn your PDF files into easy to edit PPT and PPTX slideshows.",
    icon: Presentation,
    colorType: "powerpoint" as const,
  },
  {
    title: "PDF to Excel",
    description: "Pull data straight from PDFs into Excel spreadsheets in a few short seconds.",
    icon: Sheet,
    colorType: "excel" as const,
  },
  {
    title: "Word to PDF",
    description: "Make DOC and DOCX files easy to read by converting them to PDF.",
    icon: FileText,
    colorType: "word" as const,
  },
  {
    title: "PowerPoint to PDF",
    description: "Make PPT and PPTX slideshows easy to view by converting them to PDF.",
    icon: Presentation,
    colorType: "powerpoint" as const,
  },
  {
    title: "Excel to PDF",
    description: "Make EXCEL spreadsheets easy to read by converting them to PDF.",
    icon: Sheet,
    colorType: "excel" as const,
  },
  {
    title: "Edit PDF",
    description: "Add text, images, shapes or freehand annotations to a PDF document. Edit the size, font, and color of the added content.",
    icon: PenTool,
    colorType: "pdf" as const,
    isNew: true,
  },
  {
    title: "PDF to JPG",
    description: "Convert each PDF page into a JPG or extract all images contained in a PDF.",
    icon: Image,
    colorType: "image" as const,
  },
  {
    title: "JPG to PDF",
    description: "Convert JPG images to PDF in seconds. Easily adjust orientation and margins.",
    icon: Camera,
    colorType: "image" as const,
  },
  {
    title: "Sign PDF",
    description: "Sign yourself or request electronic signatures from others.",
    icon: PenTool,
    colorType: "pdf" as const,
  },
  {
    title: "Watermark",
    description: "Stamp an image or text over your PDF in seconds. Choose the typography, transparency and position.",
    icon: Droplets,
    colorType: "pdf" as const,
  },
  {
    title: "Rotate PDF",
    description: "Rotate your PDFs the way you need them. You can even rotate multiple PDFs at once!",
    icon: RotateCw,
    colorType: "pdf" as const,
  },
  {
    title: "HTML to PDF",
    description: "Convert webpages in HTML to PDF. Copy and paste the URL of the page you want and convert it to PDF with a click.",
    icon: Globe,
    colorType: "pdf" as const,
  },
  {
    title: "Unlock PDF",
    description: "Remove PDF password security, giving you the freedom to use your PDFs as you want.",
    icon: Unlock,
    colorType: "pdf" as const,
  },
  {
    title: "Protect PDF",
    description: "Protect PDF files with a password. Encrypt PDF documents to prevent unauthorized access.",
    icon: Shield,
    colorType: "pdf" as const,
  },
  {
    title: "Organize PDF",
    description: "Sort pages of your PDF file however you like. Delete PDF pages or add PDF pages to your document at your convenience.",
    icon: FolderOpen,
    colorType: "pdf" as const,
  },
  {
    title: "PDF to PDF/A",
    description: "Transform your PDF to PDF/A, the ISO-standardized version of PDF for long-term archiving. Your PDF will preserve formatting when accessed in the future.",
    icon: FileCheck,
    colorType: "pdf" as const,
  },
  {
    title: "Repair PDF",
    description: "Repair a damaged PDF and recover data from corrupt PDF. Fix PDF files with our Repair tool.",
    icon: Wrench,
    colorType: "pdf" as const,
  },
  {
    title: "Page numbers",
    description: "Add page numbers into PDFs with ease. Choose your positions, dimensions, typography.",
    icon: Hash,
    colorType: "pdf" as const,
  },
  {
    title: "Scan to PDF",
    description: "Capture document scans from your mobile device and send them instantly to your browser.",
    icon: Scan,
    colorType: "pdf" as const,
  },
  {
    title: "OCR PDF",
    description: "Easily convert scanned PDF into searchable and selectable documents.",
    icon: Eye,
    colorType: "pdf" as const,
  },
  {
    title: "Compare PDF",
    description: "Show a side-by-side document comparison and easily spot changes between different file versions.",
    icon: BarChart3,
    colorType: "pdf" as const,
    isNew: true,
  },
  {
    title: "Redact PDF",
    description: "Redact text and graphics to permanently remove sensitive information from a PDF.",
    icon: Eraser,
    colorType: "pdf" as const,
    isNew: true,
  },
  {
    title: "Crop PDF",
    description: "Crop margins of PDF documents or select specific areas, then apply the changes to one page or the whole document.",
    icon: Crop,
    colorType: "pdf" as const,
    isNew: true,
  },
];

export function ConversionGrid() {

    const navigate = useNavigate();
    const handleNavigation = (path: string) => {
        navigate(path);
        };

      const handlePremiumClick = () => {
        navigate("/tools");
      };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {conversionTools.map((tool, index) => (
        <ConversionTool
          key={index}
          title={tool.title}
          description={tool.description}
          icon={tool.icon}
          colorType={tool.colorType}
          isNew={tool.isNew}
          onClick={() => {console.log(`Converting with ${tool.title}`);
          navigate("/tools")
        }}
        />
      ))}
      
      {/* Workflow Card */}
      <div className="md:col-span-2 lg:col-span-1 xl:col-span-1">
        <div className="relative overflow-hidden bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-2xl p-6 h-full backdrop-blur-sm group cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="relative z-10">
            <div className="flex items-start gap-3 mb-4">
              <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-500 text-white rounded-2xl shadow-lg shadow-indigo-500/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                <Workflow className="h-6 w-6" />
              </div>
            </div>
            <h3 className="font-bold text-xl mb-3 text-foreground group-hover:text-purple-400 transition-colors duration-300">
              AI Workflows
            </h3>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
              Create intelligent workflows with AI-powered automation. Chain multiple conversions and optimize your productivity.
            </p>
            <button className="text-purple-400 font-semibold text-sm hover:text-purple-300 transition-colors flex items-center gap-2 group/btn">
              <span>Build Workflow</span>
              <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}