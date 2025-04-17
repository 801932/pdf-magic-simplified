
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FileUploader from "@/components/FileUploader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";
import ProcessingAnimation from "@/components/ProcessingAnimation";

const Split = () => {
  const [file, setFile] = useState<File | null>(null);
  const [pageRange, setPageRange] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  
  const handleFilesSelected = (selectedFiles: File[]) => {
    if (selectedFiles.length > 0) {
      setFile(selectedFiles[0]);
    }
  };

  const handleSplit = async () => {
    if (!file) {
      toast({
        title: "No file selected",
        description: "Please select a file to split",
        variant: "destructive"
      });
      return;
    }

    if (!pageRange.trim()) {
      toast({
        title: "No page range specified",
        description: "Please specify which pages to extract",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    
    toast({
      title: "File split complete",
      description: "Your document has been successfully split"
    });
    
    // Reset form
    setFile(null);
    setPageRange("");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-4 text-center">Split Documents</h1>
          <p className="text-center text-gray-500 mb-8">
            Extract specific pages from Excel, Word, PDF, and image files
          </p>
          
          {isProcessing ? (
            <ProcessingAnimation text="Splitting your file..." />
          ) : (
            <div className="max-w-3xl mx-auto space-y-8">
              <FileUploader 
                onFilesSelected={handleFilesSelected}
                multiple={false}
                accept=".pdf,.doc,.docx,.xls,.xlsx"
              />
              
              {file && (
                <div className="space-y-6 p-6 border border-gray-200 rounded-lg">
                  <div>
                    <h2 className="text-xl font-semibold mb-2">Selected File</h2>
                    <div className="p-3 bg-gray-50 rounded-lg flex justify-between items-center">
                      <span className="truncate">{file.name}</span>
                      <span className="text-gray-500 text-sm">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="pageRange">Pages to Extract</Label>
                    <Input
                      id="pageRange"
                      placeholder="e.g., 1-3, 5, 7-10"
                      value={pageRange}
                      onChange={(e) => setPageRange(e.target.value)}
                    />
                    <p className="text-xs text-gray-500">
                      Specify individual pages (e.g., 5) or page ranges (e.g., 1-3)
                    </p>
                  </div>
                  
                  <div className="flex justify-center pt-4">
                    <Button 
                      onClick={handleSplit}
                      className="bg-primary hover:bg-primary/90 px-8"
                    >
                      Split Document
                    </Button>
                  </div>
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

export default Split;
