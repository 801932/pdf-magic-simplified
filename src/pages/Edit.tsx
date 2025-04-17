
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FileUploader from "@/components/FileUploader";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import ProcessingAnimation from "@/components/ProcessingAnimation";

const Edit = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const handleFilesSelected = (selectedFiles: File[]) => {
    if (selectedFiles.length > 0) {
      setFile(selectedFiles[0]);
    }
  };

  const handleEdit = async () => {
    if (!file) {
      toast({
        title: "No file selected",
        description: "Please select a file to edit",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    
    toast({
      title: "Edit mode ready",
      description: "Your document is ready for editing"
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-4 text-center">Edit Documents</h1>
          <p className="text-center text-gray-500 mb-8">
            Make changes to Excel, Word, PDF, and image files
          </p>
          
          {isProcessing ? (
            <ProcessingAnimation text="Preparing your document for editing..." />
          ) : (
            <div className="max-w-3xl mx-auto space-y-8">
              <FileUploader 
                onFilesSelected={handleFilesSelected}
                multiple={false}
                accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
              />
              
              {file && (
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold">Selected File</h2>
                  <div className="p-3 bg-gray-50 rounded-lg flex justify-between items-center">
                    <span className="truncate">{file.name}</span>
                    <span className="text-gray-500 text-sm">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </span>
                  </div>
                  
                  <div className="flex justify-center pt-4">
                    <Button 
                      onClick={handleEdit}
                      className="bg-primary hover:bg-primary/90 px-8"
                    >
                      Edit Document
                    </Button>
                  </div>
                </div>
              )}

              {!file && (
                <div className="text-center text-gray-500 mt-8">
                  <p>Upload a document to begin editing</p>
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

export default Edit;
