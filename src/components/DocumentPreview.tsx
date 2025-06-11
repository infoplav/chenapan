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
}

interface DocumentPreviewProps {
  documentType: string;
  companyData: CompanyData;
  documentData: any;
}

export const DocumentPreview = ({ documentType, companyData, documentData }: DocumentPreviewProps) => {
  const currentDate = format(new Date(), 'MMMM dd, yyyy');

  const renderNDA = () => {
    return (
      <div className="space-y-3 bg-white text-xs">
        {/* Header with Logo on Left */}
        <div className="flex items-start justify-between pb-2 border-b border-gray-100">
          <div className="flex items-center">
            {companyData.lawFirmLogo && (
              <img src={companyData.lawFirmLogo} alt="Law Firm Logo" className="h-6 object-contain mr-3" />
            )}
          </div>
          <div className="text-right">
            <h1 className="text-sm font-medium text-gray-900 mb-0.5">
              NON-DISCLOSURE AGREEMENT
            </h1>
            <p className="text-xs text-gray-500">{currentDate}</p>
          </div>
        </div>

        {/* Minimalist Design Line */}
        <div 
          className="w-full h-px mb-3"
          style={{ backgroundColor: companyData.lawFirmColor || '#1e40af' }}
        ></div>
        
        {/* Parties Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <div className="p-2 border border-gray-100 rounded">
            <h4 className="font-medium text-xs text-gray-800 mb-0.5">DISCLOSING PARTY</h4>
            <p className="font-medium text-xs">{companyData.hqCompanyName}</p>
            <p className="text-xs text-gray-500">A Delaware Corporation</p>
            <div className="mt-0.5 pt-0.5 border-t border-gray-50">
              <p className="text-xs text-gray-500">Represented by:</p>
              <p className="font-medium text-xs">{companyData.hqCeoName}</p>
              <p className="text-xs text-gray-400">Chief Executive Officer</p>
            </div>
          </div>
          <div className="p-2 border border-gray-100 rounded">
            <h4 className="font-medium text-xs text-gray-800 mb-0.5">RECEIVING PARTY</h4>
            <p className="font-medium text-xs">{companyData.subsidiaryName}</p>
            <p className="text-xs text-gray-500">Subsidiary Organization</p>
            <div className="mt-0.5 pt-0.5 border-t border-gray-50">
              <p className="text-xs text-gray-500">Represented by:</p>
              <p className="font-medium text-xs">{companyData.generalManagerName}</p>
              <p className="text-xs text-gray-400">General Manager</p>
            </div>
          </div>
        </div>
        
        {/* Content Sections */}
        <div className="space-y-2">
          <div>
            <h3 className="font-medium text-xs mb-0.5">1. CONFIDENTIAL INFORMATION</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              For purposes of this Agreement, "Confidential Information" shall include all information or material 
              that has or could have commercial value or other utility in the business in which the disclosing party is engaged.
            </p>
          </div>

          <div>
            <h3 className="font-medium text-xs mb-0.5">2. NON-DISCLOSURE OBLIGATIONS</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              The receiving party hereby agrees to hold and maintain all Confidential Information in strict confidence 
              and not disclose any information to third parties without written consent.
            </p>
          </div>

          <div>
            <h3 className="font-medium text-xs mb-0.5">3. TERM AND TERMINATION</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              This Agreement shall remain in effect for five (5) years from execution. 
              Confidentiality obligations shall survive termination.
            </p>
          </div>
        </div>

        {/* Signature Section */}
        <div className="pt-2 border-t border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="text-center">
              <h4 className="font-medium text-xs mb-0.5">{companyData.hqCompanyName}</h4>
              <div className="border-b border-gray-200 mb-0.5 pb-3 min-h-[20px] flex items-end justify-center">
                {companyData.ceoSignature && (
                  <img src={companyData.ceoSignature} alt="CEO Signature" className="h-4" />
                )}
              </div>
              <p className="font-medium text-xs">{companyData.hqCeoName}</p>
              <p className="text-xs text-gray-500">CEO</p>
              <p className="text-xs text-gray-400">Date: {currentDate}</p>
            </div>
            <div className="text-center">
              <h4 className="font-medium text-xs mb-0.5">{companyData.subsidiaryName}</h4>
              <div className="border-b border-gray-200 mb-0.5 pb-3 min-h-[20px]"></div>
              <p className="font-medium text-xs">{companyData.generalManagerName}</p>
              <p className="text-xs text-gray-500">General Manager</p>
              <p className="text-xs text-gray-400">Date: _______________</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderBOD = () => (
    <div className="space-y-3 p-6 bg-white text-xs">
      <div className="text-center pb-3 border-b border-gray-100">
        {companyData.logo && (
          <div className="flex justify-center mb-2">
            <img src={companyData.logo} alt="Company Logo" className="h-8 object-contain" />
          </div>
        )}
        <h1 className="text-lg font-medium text-gray-900 mb-1">
          BOARD OF DIRECTORS RESOLUTION
        </h1>
        <p className="text-xs text-gray-500">{currentDate}</p>
      </div>
      
      <div className="space-y-3">
        <p className="text-xs">
          <strong>RESOLVED</strong>, that the Board of Directors of <strong>{companyData.hqCompanyName}</strong> 
          hereby authorizes the following actions:
        </p>
        
        <div className="p-2 border border-gray-100 rounded">
          <h3 className="font-medium text-xs mb-1">AUTHORIZATION</h3>
          <p className="text-xs text-gray-600 leading-relaxed">
            The Board authorizes <strong>{companyData.hqCeoName}</strong>, CEO, to enter into agreements 
            with <strong>{companyData.subsidiaryName}</strong> under the management of <strong>{companyData.generalManagerName}</strong>.
          </p>
        </div>

        <div className="pt-3 border-t border-gray-100">
          <div className="border-b border-gray-200 mb-1 pb-3 min-h-[30px] flex items-end">
            {companyData.ceoSignature && (
              <img src={companyData.ceoSignature} alt="Signature" className="h-6" />
            )}
          </div>
          <p className="font-medium text-xs">{companyData.hqCeoName}, CEO</p>
          <p className="text-xs text-gray-500">Date: {currentDate}</p>
        </div>
      </div>
    </div>
  );

  const renderPaymentAuth = () => (
    <div className="space-y-3 p-6 bg-white text-xs">
      <div className="text-center pb-3 border-b border-gray-100">
        {companyData.logo && (
          <div className="flex justify-center mb-2">
            <img src={companyData.logo} alt="Company Logo" className="h-8 object-contain" />
          </div>
        )}
        <h1 className="text-lg font-medium text-gray-900 mb-1">
          SPECIAL AUTHORIZATION FOR PAYMENT
        </h1>
        <p className="text-xs text-gray-500">{currentDate}</p>
      </div>
      
      <div className="space-y-3">
        <p className="text-xs text-gray-600">
          This document serves as special authorization for payment between <strong>{companyData.hqCompanyName}</strong> 
          and <strong>{companyData.subsidiaryName}</strong>.
        </p>
        
        <div className="p-2 border border-gray-100 rounded">
          <h3 className="font-medium text-xs mb-1">AUTHORIZATION DETAILS</h3>
          <p className="text-xs text-gray-600 leading-relaxed">
            <strong>{companyData.hqCeoName}</strong>, CEO, hereby authorizes 
            <strong> {companyData.generalManagerName}</strong>, General Manager, 
            to process payments as outlined in the attached documentation.
          </p>
        </div>

        <div className="pt-3 border-t border-gray-100">
          <div className="border-b border-gray-200 mb-1 pb-3 min-h-[30px] flex items-end">
            {companyData.ceoSignature && (
              <img src={companyData.ceoSignature} alt="Signature" className="h-6" />
            )}
          </div>
          <p className="font-medium text-xs">{companyData.hqCeoName}, CEO</p>
          <p className="text-xs text-gray-500">{companyData.hqCompanyName}</p>
          <p className="text-xs text-gray-500">Date: {currentDate}</p>
        </div>
      </div>
    </div>
  );

  const renderRefundLetter = () => (
    <div className="space-y-3 p-6 bg-white text-xs">
      <div className="text-center pb-3 border-b border-gray-100">
        {companyData.logo && (
          <div className="flex justify-center mb-2">
            <img src={companyData.logo} alt="Company Logo" className="h-8 object-contain" />
          </div>
        )}
        <h1 className="text-lg font-medium text-gray-900 mb-1">
          LETTER OF REFUND
        </h1>
        <p className="text-xs text-gray-500">{currentDate}</p>
      </div>
      
      <div className="space-y-2">
        <div className="space-y-1">
          <p className="text-xs text-gray-600">To: {companyData.subsidiaryName}</p>
          <p className="text-xs text-gray-600">Attention: {companyData.generalManagerName}, General Manager</p>
          
          <p className="text-xs text-gray-600 mt-3">Dear {companyData.generalManagerName},</p>
          
          <p className="text-xs text-gray-600 leading-relaxed">
            This letter serves as formal notification of refund approval from <strong>{companyData.hqCompanyName}</strong> 
            to <strong>{companyData.subsidiaryName}</strong>.
          </p>
          
          <p className="text-xs text-gray-600 leading-relaxed">
            We hereby acknowledge the request for refund and confirm that the amount will be processed 
            according to our standard refund policy and procedures.
          </p>

          <p className="text-xs text-gray-600 mt-3">Sincerely,</p>
        </div>

        <div className="pt-3 border-t border-gray-100">
          <div className="border-b border-gray-200 mb-1 pb-3 min-h-[30px] flex items-end">
            {companyData.ceoSignature && (
              <img src={companyData.ceoSignature} alt="Signature" className="h-6" />
            )}
          </div>
          <p className="font-medium text-xs">{companyData.hqCeoName}, CEO</p>
          <p className="text-xs text-gray-500">{companyData.hqCompanyName}</p>
          <p className="text-xs text-gray-500">Date: {currentDate}</p>
        </div>
      </div>
    </div>
  );

  const renderPartnerContract = () => (
    <div className="space-y-3 p-6 bg-white text-xs">
      <div className="text-center pb-3 border-b border-gray-100">
        {companyData.logo && (
          <div className="flex justify-center mb-2">
            <img src={companyData.logo} alt="Company Logo" className="h-8 object-contain" />
          </div>
        )}
        <h1 className="text-lg font-medium text-gray-900 mb-1">
          PARTNERSHIP AGREEMENT
        </h1>
        <p className="text-xs text-gray-500">{currentDate}</p>
      </div>
      
      <div className="space-y-3">
        <p className="text-xs text-gray-600">
          This Partnership Agreement is entered into between <strong>{companyData.hqCompanyName}</strong> 
          and various investors, effective as of {currentDate}.
        </p>
        
        <div className="p-2 border border-gray-100 rounded">
          <h3 className="font-medium text-xs mb-1">PARTNERSHIP TERMS</h3>
          <p className="text-xs text-gray-600 leading-relaxed">
            This agreement establishes the terms and conditions for the partnership between 
            the headquarters and investment partners.
          </p>
        </div>

        <div className="pt-3 border-t border-gray-100">
          <div className="border-b border-gray-200 mb-1 pb-3 min-h-[30px] flex items-end">
            {companyData.ceoSignature && (
              <img src={companyData.ceoSignature} alt="Signature" className="h-6" />
            )}
          </div>
          <p className="font-medium text-xs">{companyData.hqCeoName}, CEO</p>
          <p className="text-xs text-gray-500">Date: {currentDate}</p>
        </div>
      </div>
    </div>
  );

  const renderPrestationContract = () => (
    <div className="space-y-3 p-6 bg-white text-xs">
      <div className="text-center pb-3 border-b border-gray-100">
        {companyData.logo && (
          <div className="flex justify-center mb-2">
            <img src={companyData.logo} alt="Company Logo" className="h-8 object-contain" />
          </div>
        )}
        <h1 className="text-lg font-medium text-gray-900 mb-1">
          SERVICE AGREEMENT
        </h1>
        <p className="text-xs text-gray-500">{currentDate}</p>
      </div>
      
      <div className="space-y-3">
        <p className="text-xs text-gray-600">
          This Service Agreement is entered into between <strong>{companyData.subsidiaryName}</strong> 
          and <strong>Vanguard Services</strong>, effective as of {currentDate}.
        </p>
        
        <div className="p-2 border border-gray-100 rounded">
          <h3 className="font-medium text-xs mb-1">SERVICE TERMS</h3>
          <p className="text-xs text-gray-600 leading-relaxed">
            Vanguard Services will provide professional services to {companyData.subsidiaryName} 
            under the terms outlined in this agreement.
          </p>
        </div>

        <div className="pt-3 border-t border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="font-medium text-xs mb-1">{companyData.subsidiaryName}</p>
              <div className="border-b border-gray-200 mb-1 pb-3 min-h-[30px]"></div>
              <p className="font-medium text-xs">{companyData.generalManagerName}, General Manager</p>
              <p className="text-xs text-gray-500">Date: {currentDate}</p>
            </div>
            <div>
              <p className="font-medium text-xs mb-1">Vanguard Services</p>
              <div className="border-b border-gray-200 mb-1 pb-3 min-h-[30px]"></div>
              <p className="font-medium text-xs">Authorized Representative</p>
              <p className="text-xs text-gray-500">Date: {currentDate}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDocument = () => {
    switch (documentType) {
      case 'nda':
        return renderNDA();
      case 'bod':
        return renderBOD();
      case 'payment-auth':
        return renderPaymentAuth();
      case 'refund-letter':
        return renderRefundLetter();
      case 'partner-contract':
        return renderPartnerContract();
      case 'prestation-contract':
        return renderPrestationContract();
      default:
        return <div>Select a document type</div>;
    }
  };

  return (
    <div className="bg-white w-full max-w-none mx-auto min-h-[297mm] p-0" id="document-preview" style={{ width: '210mm' }}>
      <div className="p-0">
        {renderDocument()}
      </div>
    </div>
  );
};
