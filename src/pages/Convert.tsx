
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FileUploader from "@/components/FileUploader";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";
import ProcessingAnimation from "@/components/ProcessingAnimation";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue 
} from "@/components/ui/select";

const Convert = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [targetFormat, setTargetFormat] = useState("pdf");
  const [isProcessing, setIsProcessing] = useState(false);
  
  const handleFilesSelected = (selectedFiles: File[]) => {
    setFiles(selectedFiles);
  };

  const handleConvert = async () => {
    if (files.length === 0) {
      toast({
        title: "No files selected",
        description: "Please select files to convert",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    
    toast({
      title: "Conversion complete",
      description: `${files.length} ${files.length === 1 ? 'file' : 'files'} converted to ${targetFormat.toUpperCase()}`
    });
    
    // Reset selected files after successful conversion
    setFiles([]);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-4 text-center">Convert Files</h1>
          <p className="text-center text-gray-500 mb-8">
            Transform Excel, Word, PDF, and image files to other formats
          </p>
          
          {isProcessing ? (
            <ProcessingAnimation text="Converting your files..." />
          ) : (
            <div className="max-w-3xl mx-auto space-y-8">
              <FileUploader 
                onFilesSelected={handleFilesSelected}
                multiple={true}
                accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
              />
              
              {files.length > 0 && (
                <div className="space-y-6 p-6 border border-gray-200 rounded-lg">
                  <div>
                    <h2 className="text-xl font-semibold mb-2">Selected Files ({files.length})</h2>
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
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="target-format">Convert to</Label>
                    <Select value={targetFormat} onValueChange={setTargetFormat}>
                      <SelectTrigger id="target-format" className="w-full">
                        <SelectValue placeholder="Select format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pdf">PDF</SelectItem>
                        <SelectItem value="docx">Word (DOCX)</SelectItem>
                        <SelectItem value="xlsx">Excel (XLSX)</SelectItem>
                        <SelectItem value="jpg">Image (JPG)</SelectItem>
                        <SelectItem value="png">Image (PNG)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="flex justify-center pt-4">
                    <Button 
                      onClick={handleConvert}
                      className="bg-primary hover:bg-primary/90 px-8"
                    >
                      Convert Files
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

export default Convert;
