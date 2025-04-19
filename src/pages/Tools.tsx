import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ToolCard from "@/components/ToolCard";
import { useState } from "react";
import {
  FileText, Image, Split, Merge, Scan, Zap, FileArchive,
  Pencil, RotateCw, ListOrdered, Stamp, Lock, UnlockKeyhole, Shield,
  Signature, Eraser, GitCompare, FileSpreadsheet, Presentation, FileImage,
  Code, ListVideo, Wrench, Search, CircleArrowUp, CircleArrowDown
} from "lucide-react";

const Tools = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const tools = [
    {
      title: "Organize PDF",
      description: "Sort pages of your PDF file however you like.",
      icon: <ListVideo className="h-6 w-6" />,
      link: "/convert/organize",
      category: "organize",
    },
    {
      title: "Merge PDF",
      description: "Combine PDFs in the order you want with the easiest PDF merger available.",
      icon: <Merge className="h-6 w-6" />,
      link: "/convert/merge",
      category: "organize",
    },
    {
      title: "Split PDF",
      description: "Separate one page or a whole set for easy conversion into independent PDF files.",
      icon: <Split className="h-6 w-6" />,
      link: "/convert/split",
      category: "organize",
    },
    {
      title: "Scan to PDF",
      description: "Capture document scans from your mobile device.",
      icon: <Scan className="h-6 w-6" />,
      link: "/convert/scan",
      category: "convert",
    },
    {
      title: "Compress PDF",
      description: "Reduce file size while optimizing for maximal PDF quality.",
      icon: <Zap className="h-6 w-6" />,
      link: "/convert/compress",
      category: "other",
    },
    {
      title: "Repair PDF",
      description: "Repair a damaged PDF and recover data from corrupt PDF.",
      icon: <Wrench className="h-6 w-6" />,
      link: "/convert/repair",
      category: "other",
    },
    {
      title: "OCR PDF",
      description: "Convert scanned PDF into searchable text.",
      icon: <Search className="h-6 w-6" />,
      link: "/convert/ocr",
      category: "convert",
    },
    {
      title: "JPG to PDF",
      description: "Convert JPG images to PDF in seconds.",
      icon: <CircleArrowDown className="h-6 w-6" />,
      link: "/convert/jpg-to-pdf",
      category: "convert",
    },
    {
      title: "WORD to PDF",
      description: "Convert DOC and DOCX files to PDF format.",
      icon: <FileText className="h-6 w-6" />,
      link: "/convert/word-to-pdf",
      category: "convert",
    },
    {
      title: "PowerPoint to PDF",
      description: "Convert PPT and PPTX presentations to PDF.",
      icon: <Presentation className="h-6 w-6" />,
      link: "/convert/ppt-to-pdf",
      category: "convert",
    },
    {
      title: "Excel to PDF",
      description: "Convert Excel spreadsheets to PDF format.",
      icon: <FileSpreadsheet className="h-6 w-6" />,
      link: "/convert/excel-to-pdf",
      category: "convert",
    },
    {
      title: "HTML to PDF",
      description: "Convert web pages to PDF format.",
      icon: <Code className="h-6 w-6" />,
      link: "/convert/html-to-pdf",
      category: "convert",
    },
    {
      title: "PDF to JPG",
      description: "Convert each PDF page into a JPG or extract all images contained in a PDF.",
      icon: <CircleArrowUp className="h-6 w-6" />,
      link: "/convert/pdf-to-jpg",
      category: "convert",
    },
    {
      title: "PDF to WORD",
      description: "Convert PDF to editable WORD documents.",
      icon: <FileText className="h-6 w-6" />,
      link: "/convert/pdf-to-word",
      category: "convert",
    },
    {
      title: "PDF to PowerPoint",
      description: "Convert PDF to PowerPoint presentations.",
      icon: <Presentation className="h-6 w-6" />,
      link: "/convert/pdf-to-ppt",
      category: "convert",
    },
    {
      title: "PDF to Excel",
      description: "Convert PDF to Excel spreadsheets.",
      icon: <FileSpreadsheet className="h-6 w-6" />,
      link: "/convert/pdf-to-excel",
      category: "convert",
    },
    {
      title: "PDF to PDF/A",
      description: "Convert PDF to PDF/A format for long-term archiving.",
      icon: <FileArchive className="h-6 w-6" />,
      link: "/convert/pdf-to-pdfa",
      category: "convert",
    },
    {
      title: "Edit PDF",
      description: "Add or edit text, images, and shapes in your PDF.",
      icon: <Pencil className="h-6 w-6" />,
      link: "/convert/edit",
      category: "edit",
    },
    {
      title: "Rotate PDF",
      description: "Rotate PDF pages to the correct orientation.",
      icon: <RotateCw className="h-6 w-6" />,
      link: "/convert/rotate",
      category: "edit",
    },
    {
      title: "Add Page Numbers",
      description: "Add custom page numbers to your PDF.",
      icon: <ListOrdered className="h-6 w-6" />,
      link: "/convert/add-numbers",
      category: "edit",
    },
    {
      title: "Add Watermark",
      description: "Add text or image watermarks to your PDF.",
      icon: <Stamp className="h-6 w-6" />,
      link: "/convert/watermark",
      category: "edit",
    },
    {
      title: "Unlock PDF",
      description: "Remove password protection from PDF files.",
      icon: <UnlockKeyhole className="h-6 w-6" />,
      link: "/convert/unlock",
      category: "security",
    },
    {
      title: "Protect PDF",
      description: "Add password protection to your PDF.",
      icon: <Lock className="h-6 w-6" />,
      link: "/convert/protect",
      category: "security",
    },
    {
      title: "Sign PDF",
      description: "Add digital signatures to your PDF.",
      icon: <Signature className="h-6 w-6" />,
      link: "/convert/sign",
      category: "security",
    },
    {
      title: "Redact PDF",
      description: "Permanently remove sensitive information from PDF.",
      icon: <Eraser className="h-6 w-6" />,
      link: "/convert/redact",
      category: "security",
    },
    {
      title: "Compare PDF",
      description: "Compare two PDF files side by side.",
      icon: <GitCompare className="h-6 w-6" />,
      link: "/convert/compare",
      category: "other",
    },
  ];

  const filteredTools = tools.filter(tool => 
    tool.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tool.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-6 text-center">All PDF Tools</h1>
          
          <div className="mb-8 max-w-md mx-auto">
            <div className="relative">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5 absolute top-3 left-3 text-gray-400" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
                />
              </svg>
              <Input
                type="text"
                placeholder="Search tools..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTools.map((tool, index) => (
              <ToolCard
                key={index}
                title={tool.title}
                description={tool.description}
                icon={tool.icon}
                link={tool.link}
              />
            ))}
          </div>
          
          {filteredTools.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4">No tools found matching your search.</p>
              <Button 
                onClick={() => setSearchQuery("")}
                variant="outline"
              >
                Clear Search
              </Button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Tools;
