import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FileUploader from "@/components/FileUploader";
import FileList from "@/components/FileList";
import ProcessingAnimation from "@/components/ProcessingAnimation";
import { simulateFileProcessing } from "@/lib/utils";

type EditTool = "text" | "images" | "pages" | "annotate" | "rotate";

interface EditTools {
  [key: string]: {
    id: EditTool;
    name: string;
    icon: React.ReactNode;
    description: string;
  };
}

const EditPDF = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [selectedTool, setSelectedTool] = useState<EditTool | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [resultFile, setResultFile] = useState<{
    fileName: string;
    fileSize: number;
    url: string;
  } | null>(null);

  const editTools: EditTools = {
    text: {
      id: "text",
      name: "Edit Text",
      description: "Modify text content in your PDF",
      icon: (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="h-6 w-6"
        >
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      ),
    },
    images: {
      id: "images",
      name: "Add Images",
      description: "Insert, replace, or remove images",
      icon: (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="h-6 w-6"
        >
          <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
          <circle cx="9" cy="9" r="2" />
          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
        </svg>
      ),
    },
    pages: {
      id: "pages",
      name: "Manage Pages",
      description: "Add, delete, or rearrange pages",
      icon: (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="h-6 w-6"
        >
          <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="8" x2="16" y1="13" y2="13" />
          <line x1="8" x2="16" y1="17" y2="17" />
        </svg>
      ),
    },
    annotate: {
      id: "annotate",
      name: "Annotate PDF",
      description: "Add comments, highlights, and shapes",
      icon: (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="h-6 w-6"
        >
          <line x1="3" x2="21" y1="6" y2="6" />
          <line x1="3" x2="21" y1="12" y2="12" />
          <line x1="3" x2="21" y1="18" y2="18" />
        </svg>
      ),
    },
    rotate: {
      id: "rotate",
      name: "Rotate Pages",
      description: "Change the orientation of pages",
      icon: (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="h-6 w-6"
        >
          <path d="M21 2v6h-6" />
          <path d="M6 16H3v3" />
          <path d="M16 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
          <path d="M8.5 2h7l-.74 5.2a4 4 0 0 1-5.52 0L8.5 2z" />
          <path d="M2 13c0 6 8 11 8 11s8-5 8-11" />
        </svg>
      ),
    },
  };

  const handleFilesSelected = (selectedFiles: File[]) => {
    // Only keep the most recent file for editing
    setFiles([selectedFiles[0]]);
  };

  const handleToolSelect = (tool: EditTool) => {
    setSelectedTool(tool);
  };

  const handleProcessFiles = () => {
    if (files.length === 0) {
      toast({
        title: "No file selected",
        description: "Please select a PDF file to edit",
        variant: "destructive",
      });
      return;
    }

    if (!selectedTool) {
      toast({
        title: "No tool selected",
        description: "Please select an editing tool",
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
          description: "Your PDF has been edited successfully",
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
    setSelectedTool(null);
    setIsComplete(false);
    setResultFile(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-4">Edit PDF</h1>
            <p className="text-gray-600">
              Make changes to your PDF without needing special software.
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
                  <h3 className="text-lg font-medium mb-4">Select Editing Tool</h3>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                    {Object.values(editTools).map((tool) => (
                      <div
                        key={tool.id}
                        className={`p-4 border rounded-lg cursor-pointer transition-all ${
                          selectedTool === tool.id 
                            ? "border-primary bg-primary/5 shadow-sm" 
                            : "hover:border-gray-300 hover:bg-gray-50"
                        }`}
                        onClick={() => handleToolSelect(tool.id)}
                      >
                        <div className="flex flex-col items-center text-center">
                          <div className={`mb-2 ${selectedTool === tool.id ? "text-primary" : "text-gray-600"}`}>
                            {tool.icon}
                          </div>
                          <h4 className="font-medium">{tool.name}</h4>
                          <p className="text-xs text-gray-500 mt-1">{tool.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 text-center">
                    <Button 
                      onClick={handleProcessFiles}
                      className="bg-primary hover:bg-primary/90 text-white"
                      size="lg"
                      disabled={!selectedTool}
                    >
                      {selectedTool 
                        ? `Apply ${editTools[selectedTool]?.name}` 
                        : "Select a tool"
                      }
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
                  <h3 className="text-xl font-medium mb-4">Your edited PDF is ready!</h3>
                  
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
                    Edit Another File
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

export default EditPDF;
