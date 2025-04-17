
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">About PDF Magic</h1>
            <p className="text-xl text-gray-600">
              Making PDF management simple, fast, and accessible for everyone.
            </p>
          </div>

          <div className="prose prose-blue mx-auto">
            <h2>Our Mission</h2>
            <p>
              PDF Magic was created with a simple mission: to provide essential PDF tools that are easy to use, 
              accessible to everyone, and completely free. We believe that working with PDF documents 
              shouldn't require expensive software or technical knowledge.
            </p>

            <h2>What We Offer</h2>
            <p>
              Our platform provides a range of useful tools to help you work with PDF files quickly and efficiently:
            </p>
            <ul>
              <li><strong>Merge PDFs</strong> - Combine multiple PDFs into a single document</li>
              <li><strong>Split PDFs</strong> - Extract specific pages from your PDF files</li>
              <li><strong>Compress PDFs</strong> - Reduce file size while maintaining quality</li>
              <li><strong>Convert PDFs</strong> - Transform PDFs into other useful formats</li>
              <li><strong>Edit PDFs</strong> - Make basic changes without specialized software</li>
            </ul>

            <h2>Privacy & Security</h2>
            <p>
              We take your privacy seriously. All files uploaded to PDF Magic are automatically deleted from our servers 
              after processing. We don't store your documents, and your data remains private and secure.
            </p>
            <p>
              Our service uses secure HTTPS connections to protect your data during transfer, and we never share 
              your information with third parties.
            </p>

            <h2>How It Works</h2>
            <p>
              PDF Magic operates entirely in your web browser, making it accessible from any device with internet access.
              There's no need to download or install software - simply upload your files, choose your desired operation,
              and download the results.
            </p>

            <h2>Our Technology</h2>
            <p>
              PDF Magic is built using modern web technologies to ensure a fast, reliable experience:
            </p>
            <ul>
              <li>React for a responsive, interactive user interface</li>
              <li>PDF.js for high-quality PDF rendering and manipulation</li>
              <li>Cloud-based processing for speed and reliability</li>
              <li>Mobile-friendly design that works on any device</li>
            </ul>

            <h2>Contact Us</h2>
            <p>
              Have questions, suggestions, or feedback? We'd love to hear from you!
              Email us at <a href="mailto:support@pdfmagic.example.com">support@pdfmagic.example.com</a>.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
