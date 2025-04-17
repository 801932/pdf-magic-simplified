import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FileUploader from "@/components/FileUploader";
import FileList from "@/components/FileList";
import ProcessingAnimation from "@/components/ProcessingAnimation";
import { simulateFileProcessing, formatFileSize } from "@/lib/utils";

type CompressionLevel = "low" | "medium" | "high";

const CompressionInfo = {
  low: {
    label: "Low Compression",
    description: "Better quality, larger file size",
    reduction: "20-30%"
  },
  medium: {
    label: "Medium Compression",
    description: "Balanced quality and size",
    reduction: "50-60%"
  },
  high: {
    label: "High Compression",
    description: "Smaller file size, reduced quality",
    reduction: "70-80%"
  }
};

const CompressPDF = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [compressionLevel, setCompressionLevel] = useState<CompressionLevel>("medium");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [resultFile, setResultFile] = useState<{
    fileName: string;
    fileSize: number;
    originalSize: number;
    reduction: number;
    url: string;
  } | null>(null);

  const handleFilesSelected = (selectedFiles: File[]) => {
    // Only keep the most recent file for compression
    setFiles([selectedFiles[0]]);
  };

  const handleProcessFiles = () => {
    if (files.length === 0) {
      toast({
        title: "No file selected",
        description: "Please select a PDF file to compress",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    
    // Simulate processing delay
    simulateFileProcessing((result) => {
      setIsProcessing(false);
      
      if (result.success && result.data) {
        // Calculate a realistic compression reduction based on the selected level
        const originalSize = files[0].size;
        let reductionPercent;
        
        switch(compressionLevel) {
          case "low":
            reductionPercent = 25 + Math.random() * 10; // 25-35%
            break;
          case "medium":
            reductionPercent = 50 + Math.random() * 15; // 50-65%
            break;
          case "high":
            reductionPercent = 70 + Math.random() * 15; // 70-85%
            break;
          default:
            reductionPercent = 50;
        }
        
        const newSize = Math.round(originalSize * (1 - (reductionPercent / 100)));
        
        setIsComplete(true);
        setResultFile({
          ...result.data,
          fileSize: newSize,
          originalSize: originalSize,
          reduction: reductionPercent
        });
        
        toast({
          title: "Success!",
          description: "Your PDF has been compressed successfully",
        });
      } else {
        toast({
          title: "Error",
          description: result.error || "An unknown error occurred",
          variant: "destructive",
        });
      }
    }, 3000);
  };

  const handleReset = () => {
    setFiles([]);
    setIsComplete(false);
    setResultFile(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-4">Compress PDF</h1>
            <p className="text-gray-600">
              Reduce the size of your PDF files while maintaining quality.
            </p>
          </div>

          {!isProcessing && !isComplete ? (
            <>
              <FileUploader 
                onFilesSelected={handleFilesSelected}
                multiple={false}
              />

              <FileList 
                files={files}
                onRemove={() => setFiles([])}
              />

              {files.length > 0 && (
                <div className="mt-8 p-6 border rounded-lg bg-gray-50">
                  <h3 className="text-lg font-medium mb-4">Compression Options</h3>
                  
                  <RadioGroup value={compressionLevel} onValueChange={(value) => setCompressionLevel(value as CompressionLevel)}>
                    {(Object.keys(CompressionInfo) as CompressionLevel[]).map((level) => (
                      <div key={level} className="flex items-start space-x-2 mb-4">
                        <RadioGroupItem value={level} id={`level-${level}`} />
                        <div>
                          <Label htmlFor={`level-${level}`} className="font-medium">
                            {CompressionInfo[level].label}
                          </Label>
                          <p className="text-sm text-gray-500">{CompressionInfo[level].description}</p>
                          <p className="text-xs text-gray-400">Expected reduction: {CompressionInfo[level].reduction}</p>
                        </div>
                      </div>
                    ))}
                  </RadioGroup>
                  
                  <div className="mt-6 text-center">
                    <Button 
                      onClick={handleProcessFiles}
                      className="bg-primary hover:bg-primary/90 text-white"
                      size="lg"
                    >
                      Compress PDF
                    </Button>
                  </div>
                </div>
              )}
            </>
          ) : isProcessing ? (
            <ProcessingAnimation isComplete={false} />
          ) : (
            <div className="text-center">
              <ProcessingAnimation isComplete={true} />
              
              {resultFile && (
                <div className="mt-8 p-6 border rounded-lg bg-gray-50">
                  <h3 className="text-xl font-medium mb-4">Your compressed PDF is ready!</h3>
                  
                  <div className="flex flex-col items-center space-y-4 mb-6">
                    <div className="flex items-center space-x-2">
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        className="h-8 w-8 text-pdf" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={2} 
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
                        />
                      </svg>
                      <span className="text-lg font-medium">{resultFile.fileName}</span>
                    </div>
                    
                    <div className="bg-green-50 rounded-lg p-4 w-full max-w-sm">
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-gray-500">Original size:</span>
                        <span className="text-sm font-medium">{formatFileSize(resultFile.originalSize)}</span>
                      </div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-gray-500">New size:</span>
                        <span className="text-sm font-medium">{formatFileSize(resultFile.fileSize)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Reduction:</span>
                        <span className="text-sm font-medium text-green-600">{resultFile.reduction.toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                  
                  <Button className="bg-primary hover:bg-primary/90 mr-4">
                    Download PDF
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    onClick={handleReset}
                  >
                    Compress Another File
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CompressPDF;
