
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const generatePDF = async (documentType: string, companyData: any, documentData?: any) => {
  const elementId = documentType === 'invoice' ? 'invoice-preview' : 'document-preview';
  const element = document.getElementById(elementId);
  
  if (!element) {
    throw new Error('Preview element not found');
  }

  try {
    if (documentType === 'nda') {
      return await generateNDAPDF(element, companyData);
    }
    
    return await generateStandardPDF(element, documentType, companyData, documentData);
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw new Error('Failed to generate PDF');
  }
};

const generateNDAPDF = async (element: HTMLElement, companyData: any) => {
  console.log('Starting NDA PDF generation...');
  
  // Find the two page containers
  const page1 = element.querySelector('[data-page="1"]') as HTMLElement;
  const page2 = element.querySelector('[data-page="2"]') as HTMLElement;
  
  if (!page1 || !page2) {
    console.error('NDA pages not found');
    throw new Error('NDA pages not found');
  }

  console.log('Found both NDA pages, creating PDF...');
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pdfWidth = 210; // A4 width in mm
  const pdfHeight = 297; // A4 height in mm
  console.log(`PDF dimensions: ${pdfWidth}x${pdfHeight}mm`);

  // Prepare page elements for capture
  const originalStyles: string[] = [];
  [page1, page2].forEach((page, index) => {
    originalStyles[index] = page.style.cssText;
    page.style.padding = '0';
    page.style.margin = '0';
    page.style.border = 'none';
    page.style.backgroundColor = '#ffffff';
    page.style.boxSizing = 'border-box';
    page.style.width = '210mm';
    page.style.height = '297mm';
  });

  // Capture Page 1
  const canvas1 = await html2canvas(page1, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: '#ffffff',
    width: page1.scrollWidth,
    height: page1.scrollHeight
  });

  const imgData1 = canvas1.toDataURL('image/png');
  console.log('Page 1 image captured, adding to PDF...');
  
  // Try a completely different approach - add image with strict height limit
  const contentHeight = 220; // Leave 77mm for footer area
  pdf.addImage(imgData1, 'PNG', 0, 0, pdfWidth, contentHeight);
  
  // Add Baker McKenzie footer with fixed coordinates well within page
  console.log('Adding footer to page 1...');
  pdf.setFontSize(10);
  pdf.setTextColor(220, 38, 38);
  pdf.text('Baker McKenzie.', 25, 260);
  
  pdf.setTextColor(100, 100, 100);
  pdf.text('Page 1/2', pdfWidth - 60, 260);
  
  pdf.setFillColor(220, 38, 38);
  pdf.rect(pdfWidth - 40, 254, 6, 6, 'F');
  console.log('Page 1 footer added at Y=260mm');

  // Add Page 2
  pdf.addPage();
  
  const canvas2 = await html2canvas(page2, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: '#ffffff',
    width: page2.scrollWidth,
    height: page2.scrollHeight
  });

  const imgData2 = canvas2.toDataURL('image/png');
  console.log('Page 2 image captured, adding to PDF...');
  pdf.addImage(imgData2, 'PNG', 0, 0, pdfWidth, contentHeight);
  
  // Add Baker McKenzie footer to page 2 with same coordinates
  console.log('Adding footer to page 2...');
  pdf.setFontSize(10);
  pdf.setTextColor(220, 38, 38);
  pdf.text('Baker McKenzie.', 25, 260);
  
  pdf.setTextColor(100, 100, 100);
  pdf.text('Page 2/2', pdfWidth - 60, 260);
  
  pdf.setFillColor(220, 38, 38);
  pdf.rect(pdfWidth - 40, 254, 6, 6, 'F');
  console.log('Page 2 footer added at Y=260mm');

  // Restore original styles
  [page1, page2].forEach((page, index) => {
    page.style.cssText = originalStyles[index];
  });

  const fileName = `nda-${Date.now()}.pdf`;
  console.log(`Saving PDF as: ${fileName}`);
  pdf.save(fileName);
  console.log('PDF generation completed!');
};

const generateStandardPDF = async (element: HTMLElement, documentType: string, companyData: any, documentData?: any) => {
  // Original standard PDF generation logic for other document types
  const originalStyle = element.style.cssText;
  element.style.padding = '0';
  element.style.maxWidth = '210mm';
  element.style.margin = '0 auto';
  element.style.backgroundColor = '#ffffff';
  element.style.boxSizing = 'border-box';
  element.style.border = 'none';

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: '#ffffff',
    width: element.scrollWidth,
    height: element.scrollHeight
  });

  element.style.cssText = originalStyle;

  const imgData = canvas.toDataURL('image/png');
  
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pdfWidth = 210;
  const pdfHeight = 297;
  const footerHeight = 15;
  
  const leftMargin = 25;
  const rightMargin = 25;
  const topMargin = 20;
  const bottomMargin = 20;
  
  const contentWidth = pdfWidth - leftMargin - rightMargin;
  const usableHeight = pdfHeight - topMargin - bottomMargin - footerHeight;
  
  const imgWidth = contentWidth;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;
  
  let heightLeft = imgHeight;
  let position = topMargin;
  let pageNumber = 1;
  let totalPages = Math.ceil(imgHeight / usableHeight);

  pdf.addImage(imgData, 'PNG', leftMargin, position, imgWidth, imgHeight);
  
  heightLeft -= usableHeight;

  while (heightLeft >= 0) {
    position = topMargin - (imgHeight - heightLeft);
    pdf.addPage();
    pageNumber++;
    pdf.addImage(imgData, 'PNG', leftMargin, position, imgWidth, imgHeight);
    heightLeft -= usableHeight;
  }

  const fileName = documentType === 'invoice' 
    ? `invoice-${documentData?.invoiceNumber || Date.now()}.pdf`
    : `${documentType}-${Date.now()}.pdf`;
  
  pdf.save(fileName);
};
