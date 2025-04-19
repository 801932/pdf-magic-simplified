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
import { useParams } from "react-router-dom";
import NotFound from "./NotFound";
import {
  FileText, Image, Split, Merge, Scan, Zap, FileArchive,
  Pencil, RotateCw, ListOrdered, Stamp, Lock, UnlockKeyhole, Shield,
  Signature, Eraser, GitCompare, FileSpreadsheet, Presentation, FileImage,
  Code, ListVideo, Wrench, Search, CircleArrowUp, CircleArrowDown
} from "lucide-react";

type ConversionFormat = "word" | "excel" | "powerpoint" | "jpg" | "png" | "text";

interface FormatOption {
  value: ConversionFormat;
  label: string;
  icon: React.ReactNode;
  extension: string;
}

interface PdfTool {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  category: "organize" | "convert" | "edit" | "security" | "other";
  path: string;
}

const pdfTools: PdfTool[] = [
  {
    id: "scan-to-pdf",
    title: "Scan to PDF",
    description: "Capture document scans from your mobile device.",
    icon: <Scan className="h-6 w-6" />,
    category: "convert",
    path: "/convert/scan-to-pdf"
  },
  {
    id: "ocr",
    title: "OCR PDF",
    description: "Convert scanned PDF into searchable text.",
    icon: <FileText className="h-6 w-6" />,
    category: "convert",
    path: "/convert/ocr"
  },
  {
    id: "jpg-to-pdf",
    title: "JPG to PDF",
    description: "Convert JPG images to PDF in seconds.",
    icon: <FileText className="h-6 w-6" />,
    category: "convert",
    path: "/convert/jpg-to-pdf"
  },
  {
    id: "word-to-pdf",
    title: "WORD to PDF",
    description: "Convert DOC and DOCX files to PDF format.",
    icon: <FileText className="h-6 w-6" />,
    category: "convert",
    path: "/convert/word-to-pdf"
  },
  {
    id: "powerpoint-to-pdf",
    title: "PowerPoint to PDF",
    description: "Convert PPT and PPTX presentations to PDF.",
    icon: <FileText className="h-6 w-6" />,
    category: "convert",
    path: "/convert/powerpoint-to-pdf"
  },
  {
    id: "excel-to-pdf",
    title: "Excel to PDF",
    description: "Convert Excel spreadsheets to PDF format.",
    icon: <FileText className="h-6 w-6" />,
    category: "convert",
    path: "/convert/excel-to-pdf"
  },
  {
    id: "html-to-pdf",
    title: "HTML to PDF",
    description: "Convert web pages to PDF format.",
    icon: <FileText className="h-6 w-6" />,
    category: "convert",
    path: "/convert/html-to-pdf"
  },
  {
    id: "pdf-to-jpg",
    title: "PDF to JPG",
    description: "Convert each PDF page into a JPG or extract all images contained in a PDF.",
    icon: <FileText className="h-6 w-6" />,
    category: "convert",
    path: "/convert/pdf-to-jpg"
  },
  {
    id: "pdf-to-word",
    title: "PDF to WORD",
    description: "Convert PDF to editable WORD documents.",
    icon: <FileText className="h-6 w-6" />,
    category: "convert",
    path: "/convert/pdf-to-word"
  },
  {
    id: "pdf-to-powerpoint",
    title: "PDF to PowerPoint",
    description: "Convert PDF to PowerPoint presentations.",
    icon: <FileText className="h-6 w-6" />,
    category: "convert",
    path: "/convert/pdf-to-powerpoint"
  },
  {
    id: "pdf-to-excel",
    title: "PDF to Excel",
    description: "Convert PDF to Excel spreadsheets.",
    icon: <FileText className="h-6 w-6" />,
    category: "convert",
    path: "/convert/pdf-to-excel"
  },
  {
    id: "pdf-to-pdfa",
    title: "PDF to PDF/A",
    description: "Convert PDF to PDF/A format for long-term archiving.",
    icon: <FileArchive className="h-6 w-6" />,
    category: "convert",
    path: "/convert/pdf-to-pdfa"
  },
  {
    id: "organize",
    title: "Organize PDF",
    description: "Sort pages of your PDF file however you like.",
    icon: <FileText className="h-6 w-6" />,
    category: "organize",
    path: "/edit"
  },
  {
    id: "merge",
    title: "Merge PDF",
    description: "Combine PDFs in the order you want with the easiest PDF merger available.",
    icon: <Merge className="h-6 w-6" />,
    category: "organize",
    path: "/merge"
  },
  {
    id: "split",
    title: "Split PDF",
    description: "Separate one page or a whole set for easy conversion into independent PDF files.",
    icon: <Split className="h-6 w-6" />,
    category: "organize",
    path: "/split"
  },
  {
    id: "edit",
    title: "Edit PDF",
    description: "Add or edit text, images, and shapes in your PDF.",
    icon: <Pencil className="h-6 w-6" />,
    category: "edit",
    path: "/edit"
  },
  {
    id: "rotate",
    title: "Rotate PDF",
    description: "Rotate PDF pages to the correct orientation.",
    icon: <RotateCw className="h-6 w-6" />,
    category: "edit",
    path: "/edit"
  },
  {
    id: "add-numbers",
    title: "Add Page Numbers",
    description: "Add custom page numbers to your PDF.",
    icon: <ListOrdered className="h-6 w-6" />,
    category: "edit",
    path: "/edit"
  },
  {
    id: "watermark",
    title: "Add Watermark",
    description: "Add text or image watermarks to your PDF.",
    icon: <Shield className="h-6 w-6" />,
    category: "edit",
    path: "/edit"
  },
  {
    id: "unlock",
    title: "Unlock PDF",
    description: "Remove password protection from PDF files.",
    icon: <UnlockKeyhole className="h-6 w-6" />,
    category: "security",
    path: "/edit"
  },
  {
    id: "protect",
    title: "Protect PDF",
    description: "Add password protection to your PDF.",
    icon: <Lock className="h-6 w-6" />,
    category: "security",
    path: "/edit"
  },
  {
    id: "sign",
    title: "Sign PDF",
    description: "Add digital signatures to your PDF.",
    icon: <Signature className="h-6 w-6" />,
    category: "security",
    path: "/edit"
  },
  {
    id: "redact",
    title: "Redact PDF",
    description: "Permanently remove sensitive information from PDF.",
    icon: <Eraser className="h-6 w-6" />,
    category: "security",
    path: "/edit"
  },
  {
    id: "compress",
    title: "Compress PDF",
    description: "Reduce file size while optimizing for maximal PDF quality.",
    icon: <Zap className="h-6 w-6" />,
    category: "other",
    path: "/compress"
  },
  {
    id: "repair",
    title: "Repair PDF",
    description: "Repair a damaged PDF and recover data from corrupt PDF.",
    icon: <Wrench className="h-6 w-6" />,
    category: "other",
    path: "/edit"
  },
  {
    id: "compare",
    title: "Compare PDF",
    description: "Compare two PDF files side by side.",
    icon: <GitCompare className="h-6 w-6" />,
    category: "other",
    path: "/edit"
  },
];

const ConvertPDF = () => {
  const { toolId } = useParams();
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [resultFile, setResultFile] = useState<{
    fileName: string;
    fileSize: number;
    url: string;
  } | null>(null);

  const tool = pdfTools.find(t => t.id === toolId);

  if (!tool) {
    return <NotFound />;
  }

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
        setIsComplete(true);
        setResultFile(result.data);
        toast({
          title: "Success!",
          description: "Your PDF has been converted successfully",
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
            <h1 className="text-3xl font-bold mb-4">{tool.title}</h1>
            <p className="text-gray-600">{tool.description}</p>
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
                <div className="mt-8 text-center">
                  <Button 
                    onClick={handleProcessFiles}
                    className="bg-primary hover:bg-primary/90 text-white"
                    size="lg"
                  >
                    Process PDF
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
                  <h3 className="text-xl font-medium mb-4">Your converted PDF is ready!</h3>
                  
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
