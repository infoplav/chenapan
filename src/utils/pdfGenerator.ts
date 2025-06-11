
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
    element.style.padding = '40px 30px'; // Add document margins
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
    
    // Calculate image dimensions to fit A4 with margins
    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    
    let heightLeft = imgHeight;
    let position = 0;

    // Add first page
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;

    // Add additional pages if needed
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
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
