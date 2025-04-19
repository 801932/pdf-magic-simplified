import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  FileText, Scan, Split, Merge, FileArchive,
  Pencil, RotateCw, ListOrdered, Shield, Lock, UnlockKeyhole,
  Signature, Trash2, Compress, Wrench, GitCompare
} from "lucide-react";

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
    icon: <Trash2 className="h-6 w-6" />,
    category: "security",
    path: "/edit"
  },
  {
    id: "compress",
    title: "Compress PDF",
    description: "Reduce file size while optimizing for maximal PDF quality.",
    icon: <Compress className="h-6 w-6" />,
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

const PdfToolsGrid = () => {
  return (
    <div className="grid gap-6">
      {(["convert", "organize", "edit", "security", "other"] as const).map((category) => {
        const categoryTools = pdfTools.filter(tool => tool.category === category);
        if (categoryTools.length === 0) return null;
        
        return (
          <div key={category} className="space-y-4">
            <h2 className="text-2xl font-bold capitalize">{category} Tools</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {categoryTools.map((tool) => (
                <Card key={tool.id} className="flex flex-col">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                      {tool.icon}
                    </div>
                    <CardTitle>{tool.title}</CardTitle>
                    <CardDescription>{tool.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                  </CardContent>
                  <CardFooter>
                    <Link to={tool.path} className="w-full">
                      <Button className="w-full">Use Tool</Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default PdfToolsGrid;
