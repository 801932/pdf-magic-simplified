
import { Button } from "@/components/ui/button";
import { formatFileSize } from "@/lib/utils";

interface FileListProps {
  files: File[];
  onRemove?: (index: number) => void;
  onReorder?: (dragIndex: number, hoverIndex: number) => void;
}

const FileList = ({ files, onRemove, onReorder }: FileListProps) => {
  if (files.length === 0) {
    return null;
  }

  return (
    <div className="mt-6 space-y-4">
      <h3 className="text-lg font-medium">Selected Files</h3>
      <ul className="divide-y divide-gray-200 border rounded-md">
        {files.map((file, index) => (
          <li key={index} className="flex items-center justify-between py-3 px-4">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-6 w-6 text-pdf" 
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
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 truncate max-w-xs md:max-w-md">
                  {file.name}
                </p>
                <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
              </div>
            </div>
            {onRemove && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onRemove(index)}
                className="text-gray-400 hover:text-gray-500"
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-5 w-5" 
                  viewBox="0 0 20 20" 
                  fill="currentColor"
                >
                  <path 
                    fillRule="evenodd" 
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" 
                    clipRule="evenodd" 
                  />
                </svg>
              </Button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FileList;
