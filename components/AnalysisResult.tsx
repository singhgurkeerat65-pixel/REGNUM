import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Copy, Check } from 'lucide-react';

interface AnalysisResultProps {
  markdown: string;
}

const AnalysisResult: React.FC<AnalysisResultProps> = ({ markdown }) => {
  const [copiedIndex, setCopiedIndex] = React.useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="bg-slate-900 px-6 py-4 border-b border-slate-800">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-blue-400">Strategy</span> Report
        </h2>
      </div>
      <div className="p-6 md:p-8 space-y-6 text-slate-800 leading-relaxed">
        <ReactMarkdown
          components={{
            h1: ({ node, ...props }) => (
              <h1 className="text-2xl font-bold text-slate-900 mt-8 mb-4 border-b pb-2" {...props} />
            ),
            h2: ({ node, ...props }) => (
              <h2 className="text-xl font-semibold text-slate-800 mt-6 mb-3" {...props} />
            ),
            h3: ({ node, ...props }) => (
              <h3 className="text-lg font-semibold text-slate-700 mt-4 mb-2" {...props} />
            ),
            ul: ({ node, ...props }) => (
              <ul className="list-disc pl-5 space-y-1 mb-4 text-slate-700" {...props} />
            ),
            ol: ({ node, ...props }) => (
              <ol className="list-decimal pl-5 space-y-1 mb-4 text-slate-700" {...props} />
            ),
            li: ({ node, ...props }) => (
              <li className="pl-1" {...props} />
            ),
            p: ({ node, ...props }) => (
              <p className="mb-4 text-slate-700" {...props} />
            ),
            strong: ({ node, ...props }) => (
              <strong className="font-semibold text-slate-900" {...props} />
            ),
            code: ({ node, className, children, ...props }: any) => {
              const match = /language-(\w+)/.exec(className || '');
              const isBlock = match && match[1] === 'text'; // We specifically asked for 'text' block for letters
              
              if (isBlock) {
                 const textContent = String(children).replace(/\n$/, '');
                 // Generate a quasi-unique ID based on content length for the copy button index
                 const uniqueId = textContent.length; 
                 
                 return (
                  <div className="relative my-6 group">
                    <div className="absolute -top-3 left-4 bg-slate-800 text-xs text-white px-2 py-1 rounded">
                      Dispute Letter / Template
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 font-mono text-sm text-slate-800 whitespace-pre-wrap shadow-sm">
                      {children}
                    </div>
                    <button
                      onClick={() => handleCopy(textContent, uniqueId)}
                      className="absolute top-4 right-4 p-2 bg-white border border-slate-200 rounded-md shadow-sm hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                      title="Copy to clipboard"
                    >
                      {copiedIndex === uniqueId ? (
                        <Check className="w-4 h-4 text-green-600" />
                      ) : (
                        <Copy className="w-4 h-4 text-slate-500" />
                      )}
                    </button>
                  </div>
                );
              }

              return (
                <code className="bg-slate-100 px-1.5 py-0.5 rounded text-sm font-mono text-slate-800" {...props}>
                  {children}
                </code>
              );
            }
          }}
        >
          {markdown}
        </ReactMarkdown>
      </div>
    </div>
  );
};

export default AnalysisResult;
