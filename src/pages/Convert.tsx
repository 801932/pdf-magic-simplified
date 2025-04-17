
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PdfToolsGrid from "@/components/PdfToolsGrid";

const Convert = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">PDF Tools</h1>
            <p className="text-gray-600">
              All the tools you need to work with PDFs in one place
            </p>
          </div>
          
          <PdfToolsGrid />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Convert;
