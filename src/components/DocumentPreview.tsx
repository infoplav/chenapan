import { format } from "date-fns";

interface CompanyData {
  logo: string;
  hqCompanyName: string;
  hqCeoName: string;
  subsidiaryName: string;
  generalManagerName: string;
  ceoSignature: string;
  brandColor: string;
  invoiceLogo?: string;
  lawFirmLogo?: string;
  lawFirmColor?: string;
  lawFirmGradientColor?: string;
}

interface VariablesData {
  bankName: string;
  accountName: string;
  accountNumber: string;
  swiftBicCode: string;
  managerPosition: string;
  subsidiaryName: string;
  subsidiaryAddress: string;
  subsidiaryCity: string;
  subsidiaryCountry: string;
  companyAddress: string;
  companyCityStateZip: string;
  companyLetterhead: string;
  footerText: string;
}

interface InvoiceItem {
  description: string;
  subdescription?: string;
  refNumber?: string;
  quantity: number;
  price: number;
  total: number;
}

interface InvoiceData {
  invoiceNumber: string;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  total: number;
  notes: string;
}

interface DocumentData {
  customTitle: string;
  customContent: string;
  customTerms: string;
  customNotes: string;
  confidentialityPeriod?: string;
  recipientName?: string;
  recipientLastName?: string;
  newEntityName?: string;
  authorizationDetails?: string;
  refundAmount?: string;
  refundReason?: string;
}

interface DocumentPreviewProps {
  documentType: string;
  companyData: CompanyData;
  documentData: DocumentData;
  variablesData: VariablesData;
}

export const DocumentPreview = ({ documentType, companyData, documentData, variablesData }: DocumentPreviewProps) => {
  const currentDate = format(new Date(), 'MMMM dd, yyyy');

  const renderNDAHeader = () => (
    <div className="relative mb-12">
      {/* Top gradient bar */}
      <div 
        className="w-full h-32"
        style={{
          background: `linear-gradient(90deg, ${companyData.lawFirmColor || '#dc2626'} 0%, ${companyData.lawFirmGradientColor || '#b91c1c'} 100%)`
        }}
      >
        {/* Logo positioned in the header */}
        {companyData.lawFirmLogo && (
          <div className="absolute top-8 left-8">
            <img 
              src={companyData.lawFirmLogo} 
              alt="Law Firm Logo" 
              className="h-16 object-contain"
            />
          </div>
        )}
      </div>
    </div>
  );

  const renderNDAFooter = () => (
    <div className="absolute bottom-0 left-0 right-0 h-16 border-t border-gray-200 bg-white flex items-center justify-center">
      <div className="text-sm text-gray-500">
        STRICTLY CONFIDENTIAL
      </div>
    </div>
  );

  const renderPaymentAuth = () => (
    <div className="bg-white w-full max-w-none mx-auto px-16 py-10 shadow-sm border border-gray-100 overflow-auto" id="document-preview" style={{ width: '210mm', minHeight: '297mm', maxHeight: '100%' }}>
      <div className="text-center mb-10">
        {companyData.logo ? (
          <img src={companyData.logo} alt="Company Logo" className="h-20 object-contain mx-auto mb-4" />
        ) : (
          <h1 className="text-3xl font-semibold text-gray-800 mb-2">{companyData.hqCompanyName}</h1>
        )}
        <h2 className="text-2xl font-light text-gray-700">{documentData.customTitle || 'Payment Authorization Letter'}</h2>
      </div>

      <div className="mb-8">
        <p className="text-base text-gray-700 leading-relaxed">
          To Whom It May Concern,
        </p>
        <p className="text-base text-gray-700 leading-relaxed mt-4">
          This letter serves as authorization for the following payment:
        </p>
      </div>

      {documentData.authorizationDetails && (
        <div className="mb-8">
          <h3 className="text-base font-semibold text-gray-800 mb-2">Authorization Details:</h3>
          <p className="text-base text-gray-700 leading-relaxed">{documentData.authorizationDetails}</p>
        </div>
      )}

      <div className="mb-8">
        <p className="text-base text-gray-700 leading-relaxed">
          We appreciate your prompt attention to this matter.
        </p>
      </div>

      <div className="mt-12">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-base text-gray-700">{companyData.generalManagerName}</p>
            <p className="text-sm text-gray-600">{variablesData?.managerPosition || companyData.managerPosition}</p>
          </div>
          {companyData.ceoSignature && (
            <img src={companyData.ceoSignature} alt="CEO Signature" className="h-12 object-contain" />
          )}
        </div>
        <p className="text-sm text-gray-500 mt-2">Date: {currentDate}</p>
      </div>

      {documentData.customNotes && (
        <div className="mt-10">
          <h3 className="text-base font-semibold text-gray-800 mb-2">Additional Notes:</h3>
          <p className="text-base text-gray-700 leading-relaxed">{documentData.customNotes}</p>
        </div>
      )}

      <div className="mt-12 text-center">
        <p className="text-sm text-gray-500">
          {variablesData?.footerText || `© ${new Date().getFullYear()} ${companyData.hqCompanyName}. All rights reserved.`}
        </p>
      </div>
    </div>
  );

  const renderRefundLetter = () => (
    <div className="bg-white w-full max-w-none mx-auto px-16 py-10 shadow-sm border border-gray-100 overflow-auto" id="document-preview" style={{ width: '210mm', minHeight: '297mm', maxHeight: '100%' }}>
      <div className="text-center mb-10">
        {companyData.logo ? (
          <img src={companyData.logo} alt="Company Logo" className="h-20 object-contain mx-auto mb-4" />
        ) : (
          <h1 className="text-3xl font-semibold text-gray-800 mb-2">{companyData.hqCompanyName}</h1>
        )}
        <h2 className="text-2xl font-light text-gray-700">{documentData.customTitle || 'Refund Confirmation Letter'}</h2>
      </div>

      <div className="mb-8">
        <p className="text-base text-gray-700 leading-relaxed">
          Dear Customer,
        </p>
        <p className="text-base text-gray-700 leading-relaxed mt-4">
          We are writing to confirm that we have processed a refund for the following amount:
        </p>
      </div>

      <div className="mb-8">
        <h3 className="text-base font-semibold text-gray-800 mb-2">Refund Details:</h3>
        <p className="text-base text-gray-700 leading-relaxed">
          Amount: ${documentData.refundAmount || '0.00'}
        </p>
        <p className="text-base text-gray-700 leading-relaxed">
          Reason: {documentData.refundReason || 'No reason specified.'}
        </p>
      </div>

      <div className="mb-8">
        <p className="text-base text-gray-700 leading-relaxed">
          We appreciate your business and apologize for any inconvenience caused.
        </p>
      </div>

      <div className="mt-12">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-base text-gray-700">{companyData.generalManagerName}</p>
            <p className="text-sm text-gray-600">{variablesData?.managerPosition || companyData.managerPosition}</p>
          </div>
          {companyData.ceoSignature && (
            <img src={companyData.ceoSignature} alt="CEO Signature" className="h-12 object-contain" />
          )}
        </div>
        <p className="text-sm text-gray-500 mt-2">Date: {currentDate}</p>
      </div>

      {documentData.customNotes && (
        <div className="mt-10">
          <h3 className="text-base font-semibold text-gray-800 mb-2">Additional Notes:</h3>
          <p className="text-base text-gray-700 leading-relaxed">{documentData.customNotes}</p>
        </div>
      )}

      <div className="mt-12 text-center">
        <p className="text-sm text-gray-500">
          {variablesData?.footerText || `© ${new Date().getFullYear()} ${companyData.hqCompanyName}. All rights reserved.`}
        </p>
      </div>
    </div>
  );

  const renderBOD = () => {
    const recipientFullName = documentData.recipientName || 'John Smith';
    const recipientLastName = documentData.recipientLastName || 'Smith';
    const newEntityName = documentData.newEntityName || 'New European Holding S.A.';

    return (
      <div className="bg-white w-full max-w-none mx-auto px-16 py-10 shadow-sm border border-gray-100 overflow-auto" id="document-preview" style={{ width: '210mm', minHeight: '297mm', maxHeight: '100%' }}>
        {/* Header */}
        <div className="text-center mb-10">
          {companyData.logo ? (
            <img src={companyData.logo} alt="Company Logo" className="h-20 object-contain mx-auto mb-4" />
          ) : (
            <h1 className="text-3xl font-semibold text-gray-800 mb-2">{companyData.hqCompanyName}</h1>
          )}
          <h2 className="text-2xl font-light text-gray-700">{documentData.customTitle || 'Board of Directors Resolution'}</h2>
        </div>

        {/* Introduction */}
        <div className="mb-8">
          <p className="text-base text-gray-700 leading-relaxed">
            We, the undersigned, being all the members of the Board of Directors of {companyData.hqCompanyName},
            hereby consent to the adoption of the following resolutions:
          </p>
        </div>

        {/* Resolution Section */}
        <div className="mb-8">
          <h3 className="text-base font-semibold text-gray-800 mb-2">Resolutions:</h3>
          <p className="text-base text-gray-700 leading-relaxed">
            1. Approval of the appointment of {recipientFullName} as a new member of the Board of Directors.
          </p>
          <p className="text-base text-gray-700 leading-relaxed mt-4">
            2. Approval of the establishment of a new subsidiary, {newEntityName}, to expand our operations in Europe.
          </p>
        </div>

        {/* Confirmation */}
        <div className="mb-8">
          <p className="text-base text-gray-700 leading-relaxed">
            This resolution is effective as of the date first written above.
          </p>
        </div>

        {/* Signature Section */}
        <div className="mt-12">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-base text-gray-700">{companyData.hqCeoName}</p>
              <p className="text-sm text-gray-600">Chief Executive Officer</p>
            </div>
            {companyData.ceoSignature && (
              <img src={companyData.ceoSignature} alt="CEO Signature" className="h-12 object-contain" />
            )}
          </div>
          <p className="text-sm text-gray-500 mt-2">Date: {currentDate}</p>
        </div>

        {/* Additional Notes */}
        {documentData.customNotes && (
          <div className="mt-10">
            <h3 className="text-base font-semibold text-gray-800 mb-2">Additional Notes:</h3>
            <p className="text-base text-gray-700 leading-relaxed">{documentData.customNotes}</p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            {variablesData?.footerText || `© ${new Date().getFullYear()} ${companyData.hqCompanyName}. All rights reserved.`}
          </p>
        </div>
      </div>
    );
  };

  const renderNDA = () => (
    <div className="relative bg-white w-full max-w-none mx-auto shadow-sm border border-gray-100 overflow-auto min-h-screen" 
         id="document-preview" 
         style={{ width: '210mm', minHeight: '297mm' }}>
      
      {renderNDAHeader()}
      
      <div className="px-16 pb-20">
        {/* Document Title */}
        <div className="mb-8">
          <div className="border-l-4 border-red-600 pl-4">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">NON-DISCLOSURE AGREEMENT</h1>
            <p className="text-sm text-gray-600 uppercase tracking-wider">STRICTLY CONFIDENTIAL</p>
          </div>
        </div>

        {/* Introduction */}
        <div className="mb-8">
          <p className="text-base text-gray-700 leading-relaxed">
            This Non-Disclosure Agreement (the "Agreement") is entered into as of {currentDate}, by and between:
          </p>
        </div>

        {/* Parties Section */}
        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-base font-semibold text-red-600 mb-3">Disclosing Party:</h3>
            <div className="text-base text-gray-700 space-y-1">
              <p className="font-medium">{companyData.hqCompanyName}</p>
              <p>[Address]</p>
            </div>
          </div>
          
          <div>
            <h3 className="text-base font-semibold text-red-600 mb-3">Receiving Party:</h3>
            <div className="text-base text-gray-700 space-y-1">
              <p className="font-medium">{companyData.subsidiaryName}</p>
              <p>[Address]</p>
            </div>
          </div>
        </div>

        {/* Content sections */}
        <div className="space-y-6 text-base text-gray-700 leading-relaxed">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore 
            et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas 
            accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
            tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida.
          </p>
          
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore 
            et dolore magna aliqua.Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
          </p>

          {documentData.customTerms && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Additional Terms:</h4>
              <p>{documentData.customTerms}</p>
            </div>
          )}

          {documentData.customNotes && (
            <div className="mt-8">
              <h4 className="font-semibold mb-2">Notes:</h4>
              <p>{documentData.customNotes}</p>
            </div>
          )}
        </div>

        {/* Signature Section */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-base text-gray-700 mb-4">
                <strong>Disclosing Party:</strong>
              </p>
              <div className="border-b border-gray-300 mb-2 h-12"></div>
              <p className="text-sm text-gray-600">{companyData.hqCeoName}</p>
              <p className="text-sm text-gray-600">Chief Executive Officer</p>
              <p className="text-sm text-gray-600">{companyData.hqCompanyName}</p>
            </div>
            
            <div>
              <p className="text-base text-gray-700 mb-4">
                <strong>Receiving Party:</strong>
              </p>
              <div className="border-b border-gray-300 mb-2 h-12"></div>
              <p className="text-sm text-gray-600">{companyData.generalManagerName}</p>
              <p className="text-sm text-gray-600">General Manager</p>
              <p className="text-sm text-gray-600">{companyData.subsidiaryName}</p>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <p className="text-sm text-gray-600">Date: {currentDate}</p>
          </div>
        </div>
      </div>

      {renderNDAFooter()}
    </div>
  );

  switch (documentType) {
    case 'nda':
      return renderNDA();
    case 'bod':
      return renderBOD();
    case 'payment-auth':
      return renderPaymentAuth();
    case 'refund-letter':
      return renderRefundLetter();
    default:
      return (
        <div className="flex items-center justify-center h-96 text-muted-foreground">
          Select a document type to see preview
        </div>
      );
  }
};
