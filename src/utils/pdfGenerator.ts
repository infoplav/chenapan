
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const generatePDF = async (documentType: string, companyData: any, documentData?: any) => {
  const elementId = documentType === 'invoice' ? 'invoice-preview' : 'document-preview';
  const element = document.getElementById(elementId);
  
  if (!element) {
    throw new Error('Preview element not found');
  }

  try {
    // Add proper margins to the element before capturing
    const originalStyle = element.style.cssText;
    element.style.padding = '0'; // Remove padding for exact capture
    element.style.maxWidth = '210mm'; // A4 width
    element.style.margin = '0 auto';
    element.style.backgroundColor = '#ffffff';
    element.style.boxSizing = 'border-box';

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      width: element.scrollWidth,
      height: element.scrollHeight
    });

    // Restore original styles
    element.style.cssText = originalStyle;

    const imgData = canvas.toDataURL('image/png');
    
    // Use A4 format with proper dimensions
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = 210; // A4 width in mm
    const pdfHeight = 297; // A4 height in mm
    const footerHeight = 15; // Height reserved for footer (matching template)
    const contentHeight = pdfHeight - footerHeight;
    
    // Calculate image dimensions to fit A4
    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    
    let heightLeft = imgHeight;
    let position = 0;
    let pageNumber = 1;
    let totalPages = Math.ceil(imgHeight / contentHeight);

    // Add first page
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    
    // Add Baker McKenzie footer to first page if NDA
    if (documentType === 'nda') {
      // Add Baker McKenzie text on left - exact positioning
      pdf.setFontSize(9);
      pdf.setTextColor(220, 38, 38); // Red color
      pdf.text('Baker McKenzie.', 25, pdfHeight - 6);
      
      // Add page number on right - exact positioning
      pdf.setTextColor(100, 100, 100);
      pdf.text(`Page ${pageNumber}/${totalPages}`, pdfWidth - 35, pdfHeight - 6);
      
      // Add red accent bar - exact size and position
      pdf.setFillColor(220, 38, 38);
      pdf.rect(pdfWidth - 15, pdfHeight - 12, 6, 6, 'F');
    }
    
    heightLeft -= contentHeight;

    // Add additional pages if needed
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pageNumber++;
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      
      // Add Baker McKenzie footer to each page if NDA
      if (documentType === 'nda') {
        // Add Baker McKenzie text on left
        pdf.setFontSize(9);
        pdf.setTextColor(220, 38, 38); // Red color
        pdf.text('Baker McKenzie.', 25, pdfHeight - 6);
        
        // Add page number on right
        pdf.setTextColor(100, 100, 100);
        pdf.text(`Page ${pageNumber}/${totalPages}`, pdfWidth - 35, pdfHeight - 6);
        
        // Add red accent bar
        pdf.setFillColor(220, 38, 38);
        pdf.rect(pdfWidth - 15, pdfHeight - 12, 6, 6, 'F');
      }
      
      heightLeft -= contentHeight;
    }

    const fileName = documentType === 'invoice' 
      ? `invoice-${documentData?.invoiceNumber || Date.now()}.pdf`
      : `${documentType}-${Date.now()}.pdf`;
    
    pdf.save(fileName);
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw new Error('Failed to generate PDF');
  }
};
