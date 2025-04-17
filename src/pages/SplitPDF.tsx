import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FileUploader from "@/components/FileUploader";
import FileList from "@/components/FileList";
import ProcessingAnimation from "@/components/ProcessingAnimation";
import { simulateFileProcessing } from "@/lib/utils";

type SplitMode = "all" | "range" | "extract";

const SplitPDF = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [splitMode, setSplitMode] = useState<SplitMode>("all");
  const [pageRange, setPageRange] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [resultFile, setResultFile] = useState<{
    fileName: string;
    fileSize: number;
    url: string;
  } | null>(null);

  const handleFilesSelected = (selectedFiles: File[]) => {
    // Only keep the most recent file for splitting
    setFiles([selectedFiles[0]]);
  };

  const handleProcessFiles = () => {
    if (files.length === 0) {
      toast({
        title: "No file selected",
        description: "Please select a PDF file to split",
        variant: "destructive",
      });
      return;
    }

    if (splitMode === "range" && !validatePageRange(pageRange)) {
      toast({
        title: "Invalid page range",
        description: "Please enter a valid page range (e.g., 1-5 or 1,3,5)",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    
    // Simulate processing delay
    simulateFileProcessing((result) => {
      setIsProcessing(false);
      
      if (result.success && result.data) {
        setIsComplete(true);
        setResultFile(result.data);
        toast({
          title: "Success!",
          description: "Your PDF has been split successfully",
        });
      } else {
        toast({
          title: "Error",
          description: result.error || "An unknown error occurred",
          variant: "destructive",
        });
      }
    }, 2500);
  };

  const validatePageRange = (range: string): boolean => {
    // This is a simplified validation
    // Acceptable formats: "1-5" or "1,3,5" or "1,3-5,7"
    const rangePattern = /^(\d+(-\d+)?)(,\d+(-\d+)?)*$/;
    return rangePattern.test(range);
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
            <h1 className="text-3xl font-bold mb-4">Split PDF File</h1>
            <p className="text-gray-600">
              Extract pages from your PDF document or split it into multiple files.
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
                  <h3 className="text-lg font-medium mb-4">Split Options</h3>
                  
                  <RadioGroup value={splitMode} onValueChange={(value) => setSplitMode(value as SplitMode)}>
                    <div className="flex items-start space-x-2 mb-4">
                      <RadioGroupItem value="all" id="option-all" />
                      <div>
                        <Label htmlFor="option-all" className="font-medium">Extract all pages</Label>
                        <p className="text-sm text-gray-500">Create one PDF file per page</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-2 mb-4">
                      <RadioGroupItem value="range" id="option-range" />
                      <div className="flex-grow">
                        <Label htmlFor="option-range" className="font-medium">Extract page range</Label>
                        <p className="text-sm text-gray-500 mb-2">Specify pages to extract (e.g., 1-5 or 1,3,5)</p>
                        <Input 
                          type="text" 
                          placeholder="e.g., 1-5 or 1,3,5" 
                          value={pageRange}
                          onChange={(e) => setPageRange(e.target.value)}
                          disabled={splitMode !== "range"}
                          className={splitMode === "range" ? "" : "opacity-50"}
                        />
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-2">
                      <RadioGroupItem value="extract" id="option-extract" />
                      <div>
                        <Label htmlFor="option-extract" className="font-medium">Extract specific pages</Label>
                        <p className="text-sm text-gray-500">Use the visual editor to select pages</p>
                      </div>
                    </div>
                  </RadioGroup>
                  
                  <div className="mt-6 text-center">
                    <Button 
                      onClick={handleProcessFiles}
                      className="bg-primary hover:bg-primary/90 text-white"
                      size="lg"
                    >
                      Split PDF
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
                  <h3 className="text-xl font-medium mb-4">Your split PDF is ready!</h3>
                  
                  <div className="flex items-center justify-center space-x-2 mb-6">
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
                  
                  <Button className="bg-primary hover:bg-primary/90 mr-4">
                    Download PDF
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    onClick={handleReset}
                  >
                    Split Another File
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

export default SplitPDF;
