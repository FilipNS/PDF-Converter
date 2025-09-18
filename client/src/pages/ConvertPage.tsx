import { useState } from "react";
import axios, { AxiosError } from "axios";
import { Button } from '../components/ui/button';
import { Sparkles, User, Settings, Crown, Zap, Shield, Clock } from "lucide-react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";

// Tipovi konverzije koje server podržava
type ConversionType = 
  | 'word-to-pdf' 
  | 'pdf-to-word' 
  | 'png-to-jpg' 
  | 'jpg-to-png'
  | 'word-to-text'
  | 'pdf-to-text';

interface ConversionOption {
  value: ConversionType;
  label: string;
  acceptedFiles: string;
  outputExtension: string;
}

interface ConversionStats {
  wordCount: number;
  pages?: number;
  processingTime: string;
}

interface TextExtractionResponse {
  text: string;
  wordCount: number;
  pages?: number;
  processingTime: string;
}

interface ErrorResponse {
  error: string;
  details?: string;
  processingTime?: string;
}

const conversionOptions: ConversionOption[] = [
  {
    value: 'word-to-pdf',
    label: 'Word to PDF',
    acceptedFiles: '.doc,.docx',
    outputExtension: 'pdf'
  },
  {
    value: 'pdf-to-word',
    label: 'PDF to Word',
    acceptedFiles: '.pdf',
    outputExtension: 'docx'
  },
  {
    value: 'png-to-jpg',
    label: 'PNG to JPG',
    acceptedFiles: '.png',
    outputExtension: 'jpg'
  },
  {
    value: 'jpg-to-png',
    label: 'JPG to PNG',
    acceptedFiles: '.jpg,.jpeg',
    outputExtension: 'png'
  },
  {
    value: 'word-to-text',
    label: 'Word to Text',
    acceptedFiles: '.doc,.docx',
    outputExtension: 'txt'
  },
  {
    value: 'pdf-to-text',
    label: 'PDF to Text',
    acceptedFiles: '.pdf',
    outputExtension: 'txt'
  }
];

export default function ConvertPage() {
  const [file, setFile] = useState<File | null>(null);
  const [conversionType, setConversionType] = useState<ConversionType>('word-to-pdf');
  const [isConverting, setIsConverting] = useState(false);
  const [extractedText, setExtractedText] = useState<string>('');
  const [conversionStats, setConversionStats] = useState<ConversionStats | null>(null);
  const [error, setError] = useState<string>('');

  const selectedOption = conversionOptions.find(opt => opt.value === conversionType);
  
        const navigate = useNavigate();
        const handleNavigation = (path: string) => {
            navigate(path);
            };
    
        const handleClick = () => {
            navigate('/');
          };
    

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError('');
      setExtractedText('');
      setConversionStats(null);
    }
  };

  const handleConversionTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setConversionType(e.target.value as ConversionType);
    setFile(null);
    setError('');
    setExtractedText('');
    setConversionStats(null);
  };

  const validateFile = (file: File): boolean => {
    if (!selectedOption) return false;
    
    const allowedExtensions = selectedOption.acceptedFiles
      .split(',')
      .map(ext => ext.trim().toLowerCase());
    
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    
    if (!allowedExtensions.includes(fileExtension)) {
      setError(`Invalid file type. Please select a file with extension: ${selectedOption.acceptedFiles}`);
      return false;
    }

    // Proveri veličinu fajla (200MB limit)
    const maxSize = 200 * 1024 * 1024; // 200MB
    if (file.size > maxSize) {
      setError('File too large. Maximum size is 200MB.');
      return false;
    }

    return true;
  };

  const handleConvert = async () => {
    if (!file) {
      setError("Please upload a file!");
      return;
    }

    if (!validateFile(file)) {
      return;
    }

    setIsConverting(true);
    setError('');
    setExtractedText('');
    setConversionStats(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("conversionType", conversionType);

    // Dodaj quality parametar za image konverzije
    if (conversionType === 'png-to-jpg') {
      formData.append("quality", "90");
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/convert", 
        formData, 
        {
          responseType: conversionType.endsWith('-to-text') ? 'json' : 'blob',
          timeout: 30000, // 30 sekundi timeout
          onUploadProgress: (progressEvent) => {
            if (progressEvent.total) {
              const progress = Math.round(
                (progressEvent.loaded * 100) / progressEvent.total
              );
              console.log(`Upload progress: ${progress}%`);
            }
          }
        }
      );

      if (conversionType.endsWith('-to-text')) {
        // Text extraction response
        const data = response.data;
        setExtractedText(data.text);
        setConversionStats({
          wordCount: data.wordCount,
          pages: data.pages,
          processingTime: data.processingTime
        });
      } else {
        // File download response
        const blob = new Blob([response.data]);
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        
        const originalName = file.name.split('.')[0];
        const outputExtension = selectedOption?.outputExtension || 'converted';
        link.setAttribute("download", `${originalName}-converted.${outputExtension}`);
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      }

    } catch (error) {
      console.error('Conversion error:', error);
      
      const axiosError = error as AxiosError<ErrorResponse>;
      
      if (axiosError.response?.data?.error) {
        setError(axiosError.response.data.error);
      } else if (axiosError.code === 'ECONNABORTED') {
        setError('Request timeout. Please try again with a smaller file.');
      } else if (axiosError.message) {
        setError(`Network error: ${axiosError.message}`);
      } else {
        setError('Conversion failed. Please check your file and try again.');
      }
    } finally {
      setIsConverting(false);
    }
  };

  const copyToClipboard = async () => {
    if (extractedText) {
      try {
        await navigator.clipboard.writeText(extractedText);
        alert('Text copied to clipboard!');
      } catch (error) {
        console.error('Failed to copy text:', error);
      }
    }
  };

  return (

    

    <div className="container mx-auto px-6 py-12">
      <div className="max-w-4xl mx-auto">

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
                  Converter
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
          </div>
        </div>
      </header>

        <h1 className="text-3xl font-bold text-center mb-8 text-purple-800">
          File Converter
        </h1>

       

        {/* Conversion Type Selector */}
        <div className="mb-6 text-purple-700">
          <label className="block text-sm font-medium text-purple-700 mb-2">
            Conversion Type:
          </label>
          <select
            value={conversionType}
            onChange={handleConversionTypeChange}
            className="w-full px-3 py-2 border border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          >
            {conversionOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* File Upload */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-purple-700 mb-2">
            Upload File:
          </label>
          <input
            type="file"
            accept={selectedOption?.acceptedFiles}
            onChange={handleFileChange}
            className="w-full px-3 py-2 border-2 border-dashed border-purple-300 rounded-lg hover:border-purple-800 focus:border-purple-500 cursor-pointer"
            disabled={isConverting}
          />
          {selectedOption && (
            <p className="text-sm text-purple-500 mt-1">
              Accepted files: {selectedOption.acceptedFiles} (Max: 200MB)
            </p>
          )}
        </div>

        {/* File Info */}
        {file && (
          <div className="mb-6 p-4 bg-purple-50 rounded-lg">
            <p className="text-sm text-purple-800">
              <strong>Selected file:</strong> {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
            </p>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600">{error}</p>
          </div>
        )}

        {/* Convert Button */}
        <Button
          className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-colors ${
            isConverting || !file
              ? 'bg-purple-400 cursor-not-allowed'
              : 'bg-purple-600 hover:bg-purple-700 active:bg-purple-800'
          }`}
          onClick={handleConvert}
          disabled={isConverting || !file}
        >
          {isConverting ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Converting...
            </div>
          ) : (
            `Convert to ${selectedOption?.outputExtension.toUpperCase()}`
          )}
        </Button>

        {/* Text Extraction Results */}
        {extractedText && (
          <div className="mt-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-purple-800">Extracted Text:</h2>
              <Button
                onClick={copyToClipboard}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
              >
                Copy Text
              </Button>
            </div>
            
            {conversionStats && (
              <div className="mb-4 p-3 bg-purple-50 rounded-lg text-sm text-purple-600">
                Words: {conversionStats.wordCount} | 
                {conversionStats.pages && ` Pages: ${conversionStats.pages} |`}
                Processing time: {conversionStats.processingTime}
              </div>
            )}
            
            <textarea
              value={extractedText}
              readOnly
              className="w-full h-64 p-4 border border-purple-300 rounded-lg bg-purple-50 text-sm"
              placeholder="Extracted text will appear here..."
            />
          </div>
        )}

        {/* Server Status */}
        <div className="mt-6 text-center text-sm text-purple-500">
          Server: localhost:5000 | Max file size: 200MB
        </div>
      </div>
    </div>
  );
}