import React, { useRef, useState } from 'react';
import Markdown from 'react-markdown';
import { RefreshCw, Download, Loader2 } from 'lucide-react';
import { KundaliChart } from './KundaliChart';

interface Props {
  result: string;
  onReset: () => void;
}

export function ReadingResult({ result, onReset }: Props) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const handleDownloadPdf = async () => {
    if (!contentRef.current) return;
    
    setIsGeneratingPdf(true);
    const element = contentRef.current;
    
    // Temporarily hide buttons for PDF generation
    const buttons = element.querySelector('.action-buttons');
    if (buttons) {
      (buttons as HTMLElement).style.display = 'none';
    }

    try {
      const html2pdfModule = await import('html2pdf.js');
      const html2pdf = html2pdfModule.default || html2pdfModule;

      const opt = {
        margin:       [20, 20, 25, 20], // top, left, bottom, right (in mm)
        filename:     'Divya_Shiv_Kundali.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, logging: false },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak:    { mode: ['css', 'legacy'], before: 'h1, h2', avoid: ['tr', 'p', 'li'] }
      };

      const worker = html2pdf().set(opt).from(element);
      
      await worker.toPdf().get('pdf').then(function (pdf: any) {
        const totalPages = pdf.internal.getNumberOfPages();
        for (let i = 1; i <= totalPages; i++) {
          pdf.setPage(i);
          
          const pageWidth = pdf.internal.pageSize.getWidth();
          const pageHeight = pdf.internal.pageSize.getHeight();
          
          // Use Canvas for perfect Marathi Unicode & layout support
          const footerCanvas = document.createElement('canvas');
          const scale = 4; // High resolution
          footerCanvas.width = pageWidth * scale;
          footerCanvas.height = 20 * scale; 
          const ctx = footerCanvas.getContext('2d');
          
          if (ctx) {
            ctx.scale(scale, scale);
            ctx.font = 'bold 10px sans-serif';
            ctx.fillStyle = '#666666'; // Gray color for footer
            
            // Left: Page Number
            ctx.textAlign = 'left';
            ctx.fillText(`Page ${i}`, 20, 10);
            
            // Right: Watermark Text
            ctx.textAlign = 'right';
            ctx.fillText('दिव्य शिव कुंडली', pageWidth - 20, 10);
            
            const footerData = footerCanvas.toDataURL('image/png');
            // Place it at the bottom of the page (15mm from bottom edge)
            pdf.addImage(footerData, 'PNG', 0, pageHeight - 15, pageWidth, 20);
          }
        }
      }).save();
      
    } catch (error) {
      console.error("PDF generation failed:", error);
      alert("PDF download failed. Please try again or use your browser's Print feature (Ctrl+P) to save as PDF.");
    } finally {
      // Restore buttons after PDF is generated
      if (buttons) {
        (buttons as HTMLElement).style.display = 'flex';
      }
      setIsGeneratingPdf(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto" ref={contentRef}>
      <div className="bg-[#fff8f1] bg-opacity-95 backdrop-blur-sm border border-orange-200 shadow-2xl rounded-2xl overflow-hidden print:shadow-none print:border-none print:bg-white print:m-0 print:p-0">
        <div className="bg-gradient-to-r from-orange-600 to-red-700 p-6 text-center relative overflow-hidden print:bg-none print:text-black print:border-b print:border-gray-300">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 print:hidden" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
          <h2 className="text-3xl font-bold text-white relative z-10 font-serif print:text-black">दिव्य शिव कुंडली</h2>
          <p className="text-orange-100 mt-2 relative z-10 print:text-gray-700">तुमच्या पत्रिकेचे सविस्तर विश्लेषण</p>
        </div>
        
        <div className="p-6 md:p-10 print:p-4 relative">
          <div className="prose prose-orange prose-lg max-w-none 
                          prose-headings:text-orange-900 prose-headings:font-serif 
                          prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl
                          prose-p:text-gray-800 prose-p:leading-relaxed
                          prose-strong:text-orange-800 prose-strong:font-semibold
                          prose-li:text-gray-800 prose-ul:list-disc prose-ol:list-decimal">
            <Markdown
              components={{
                code(props) {
                  const { children, className, node, ...rest } = props;
                  const match = /language-(\w+)/.exec(className || '');
                  if (match && match[1] === 'kundali') {
                    try {
                      const data = JSON.parse(String(children).replace(/\n$/, ''));
                      return <KundaliChart data={data} />;
                    } catch (e) {
                      return null;
                    }
                  }
                  return <code {...rest} className={className}>{children}</code>;
                }
              }}
            >
              {result}
            </Markdown>
          </div>
          
          <div className="action-buttons mt-12 flex justify-center border-t border-orange-200 pt-8 gap-4 print:hidden">
            <button
              onClick={handleDownloadPdf}
              disabled={isGeneratingPdf}
              className="flex items-center px-6 py-3 text-white bg-orange-600 hover:bg-orange-700 rounded-lg font-medium transition-colors shadow-sm disabled:opacity-70"
            >
              {isGeneratingPdf ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Download className="w-5 h-5 mr-2" />}
              {isGeneratingPdf ? 'PDF तयार करत आहे...' : 'PDF डाउनलोड करा'}
            </button>
            <button
              onClick={onReset}
              disabled={isGeneratingPdf}
              className="flex items-center px-6 py-3 text-orange-700 bg-orange-100 hover:bg-orange-200 rounded-lg font-medium transition-colors border border-orange-300 shadow-sm disabled:opacity-70"
            >
              <RefreshCw className="w-5 h-5 mr-2" />
              नवीन प्रश्न विचारा
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

