
const Footer = () => {
  return (
    <footer className="w-full bg-slate-800 py-6 text-white mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-3">PDF Magic</h3>
            <p className="text-slate-300 text-sm">
              The easiest way to manage your PDF files online.
              No installation needed, completely free.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">Our Tools</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>Merge PDF</li>
              <li>Split PDF</li>
              <li>Compress PDF</li>
              <li>Convert PDF</li>
              <li>Edit PDF</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">Contact</h3>
            <p className="text-slate-300 text-sm">
              Questions or feedback?<br />
              Email us at: support@pdfmagic.example.com
            </p>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-slate-700 text-center text-sm text-slate-400">
          <p>© {new Date().getFullYear()} PDF Magic. All rights reserved.</p>
          <p className="mt-2">This is a demo application. Not for commercial use.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
