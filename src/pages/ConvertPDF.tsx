import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FileUploader from "@/components/FileUploader";
import FileList from "@/components/FileList";
import ProcessingAnimation from "@/components/ProcessingAnimation";
import { simulateFileProcessing } from "@/lib/utils";

type ConversionFormat = "word" | "excel" | "powerpoint" | "jpg" | "png" | "text";

interface FormatOption {
  value: ConversionFormat;
  label: string;
  icon: React.ReactNode;
  extension: string;
}

const ConvertPDF = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [conversionFormat, setConversionFormat] = useState<ConversionFormat>("word");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [resultFile, setResultFile] = useState<{
    fileName: string;
    fileSize: number;
    url: string;
  } | null>(null);

  const formatOptions: FormatOption[] = [
    {
      value: "word",
      label: "Word",
      extension: ".docx",
      icon: (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="h-5 w-5"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
          <path d="M14 3v5h5M8 13h8M8 17h8M8 9h1" />
        </svg>
      ),
    },
    {
      value: "excel",
      label: "Excel",
      extension: ".xlsx",
      icon: (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="h-5 w-5"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
          <path d="M14 3v5h5M10 12v6M14 18v-6M8 12v6M16 12v6" />
        </svg>
      ),
    },
    {
      value: "powerpoint",
      label: "PowerPoint",
      extension: ".pptx",
      icon: (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="h-5 w-5"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
          <circle cx="10" cy="13" r="2" />
          <path d="M10 15v3M14 13h3" />
        </svg>
      ),
    },
    {
      value: "jpg",
      label: "JPG Image",
      extension: ".jpg",
      icon: (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="h-5 w-5"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </svg>
      ),
    },
    {
      value: "png",
      label: "PNG Image",
      extension: ".png",
      icon: (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="h-5 w-5"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </svg>
      ),
    },
    {
      value: "text",
      label: "Text",
      extension: ".txt",
      icon: (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="h-5 w-5"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
          <path d="M14 2v6h6M8 13h8M8 17h8M8 9h8" />
        </svg>
      ),
    },
  ];

  const handleFilesSelected = (selectedFiles: File[]) => {
    // Only keep the most recent file for conversion
    setFiles([selectedFiles[0]]);
  };

  const handleProcessFiles = () => {
    if (files.length === 0) {
      toast({
        title: "No file selected",
        description: "Please select a PDF file to convert",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    
    // Simulate processing delay
    simulateFileProcessing((result) => {
      setIsProcessing(false);
      
      if (result.success && result.data) {
        // Format the filename with the correct extension
        const format = formatOptions.find(opt => opt.value === conversionFormat);
        const baseName = files[0].name.replace(/\.pdf$/i, '');
        const newFileName = `${baseName}${format?.extension}`;
        
        setIsComplete(true);
        setResultFile({
          ...result.data,
          fileName: newFileName,
        });
        
        toast({
          title: "Success!",
          description: `Your PDF has been converted to ${format?.label} successfully`,
        });
      } else {
        toast({
          title: "Error",
          description: result.error || "An unknown error occurred",
          variant: "destructive",
        });
      }
    }, 3500);
  };

  const handleReset = () => {
    setFiles([]);
    setIsComplete(false);
    setResultFile(null);
  };

  // Find the current format
  const currentFormat = formatOptions.find(opt => opt.value === conversionFormat);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-4">Convert PDF to {currentFormat?.label}</h1>
            <p className="text-gray-600">
              Turn your PDF into other file formats for easy editing.
            </p>
          </div>

          {!isProcessing && !isComplete ? (
            <>
              <Tabs 
                defaultValue="word" 
                value={conversionFormat}
                onValueChange={(value) => setConversionFormat(value as ConversionFormat)}
                className="mb-8"
              >
                <TabsList className="grid grid-cols-3 md:grid-cols-6 w-full">
                  {formatOptions.map((format) => (
                    <TabsTrigger key={format.value} value={format.value} className="flex items-center gap-2">
                      {format.icon}
                      <span className="hidden md:inline">{format.label}</span>
                    </TabsTrigger>
                  ))}
                </TabsList>
                {formatOptions.map((format) => (
                  <TabsContent key={format.value} value={format.value}>
                    <div className="text-sm text-gray-500 mb-4">
                      <p>Convert your PDF to {format.label} format ({format.extension}).</p>
                    </div>
                  </TabsContent>
                ))}
              </Tabs>

              <FileUploader 
                onFilesSelected={handleFilesSelected}
                multiple={false}
              />

              <FileList 
                files={files}
                onRemove={() => setFiles([])}
              />

              {files.length > 0 && (
                <div className="mt-8 text-center">
                  <Button 
                    onClick={handleProcessFiles}
                    className="bg-primary hover:bg-primary/90 text-white"
                    size="lg"
                  >
                    Convert to {currentFormat?.label}
                  </Button>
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
                  <h3 className="text-xl font-medium mb-4">Your {currentFormat?.label} file is ready!</h3>
                  
                  <div className="flex items-center justify-center space-x-2 mb-6">
                    {currentFormat?.icon}
                    <span className="text-lg font-medium">{resultFile.fileName}</span>
                  </div>
                  
                  <Button className="bg-primary hover:bg-primary/90 mr-4">
                    Download {currentFormat?.label}
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    onClick={handleReset}
                  >
                    Convert Another File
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

export default ConvertPDF;
