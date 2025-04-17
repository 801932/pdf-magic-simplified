
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FileUploader from "@/components/FileUploader";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import ProcessingAnimation from "@/components/ProcessingAnimation";

const Merge = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const handleFilesSelected = (selectedFiles: File[]) => {
    setFiles(selectedFiles);
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      toast({
        title: "Not enough files",
        description: "Please select at least 2 files to merge",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    
    toast({
      title: "Files merged",
      description: "Your documents have been successfully merged"
    });
    
    // Reset selected files after successful merge
    setFiles([]);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-4 text-center">Merge Files</h1>
          <p className="text-center text-gray-500 mb-8">
            Combine multiple Excel, Word, PDF, and image files into a single document
          </p>
          
          {isProcessing ? (
            <ProcessingAnimation text="Merging your files..." />
          ) : (
            <div className="max-w-3xl mx-auto space-y-8">
              <FileUploader 
                onFilesSelected={handleFilesSelected}
                multiple={true}
                accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
              />
              
              {files.length > 0 && (
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold">Selected Files ({files.length})</h2>
                  <ul className="space-y-2">
                    {files.map((file, index) => (
                      <li key={index} className="p-3 bg-gray-50 rounded-lg flex justify-between items-center">
                        <span className="truncate">{file.name}</span>
                        <span className="text-gray-500 text-sm">
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex justify-center pt-4">
                    <Button 
                      onClick={handleMerge}
                      className="bg-primary hover:bg-primary/90 px-8"
                      disabled={files.length < 2}
                    >
                      Merge Files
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

export default Merge;
