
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
      <div className="space-y-6 p-6 bg-white text-sm">
        {/* Header */}
        <div className="text-center pb-4 border-b border-gray-200">
          {companyData.lawFirmLogo && (
            <div className="flex justify-center mb-3">
              <img src={companyData.lawFirmLogo} alt="Law Firm Logo" className="h-12 object-contain" />
            </div>
          )}
          <h1 className="text-xl font-semibold text-gray-900 mb-2">
            NON-DISCLOSURE AGREEMENT
          </h1>
          <p className="text-xs text-gray-600">{currentDate}</p>
        </div>
        
        {/* Parties Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-3 border border-gray-200 rounded">
            <h4 className="font-medium text-xs text-blue-800 mb-2">DISCLOSING PARTY</h4>
            <p className="font-semibold text-sm">{companyData.hqCompanyName}</p>
            <p className="text-xs text-gray-600">A Delaware Corporation</p>
            <div className="mt-2 pt-2 border-t border-gray-100">
              <p className="text-xs text-gray-600">Represented by:</p>
              <p className="font-medium text-xs">{companyData.hqCeoName}</p>
              <p className="text-xs text-gray-500">Chief Executive Officer</p>
            </div>
          </div>
          <div className="p-3 border border-gray-200 rounded">
            <h4 className="font-medium text-xs text-green-800 mb-2">RECEIVING PARTY</h4>
            <p className="font-semibold text-sm">{companyData.subsidiaryName}</p>
            <p className="text-xs text-gray-600">Subsidiary Organization</p>
            <div className="mt-2 pt-2 border-t border-gray-100">
              <p className="text-xs text-gray-600">Represented by:</p>
              <p className="font-medium text-xs">{companyData.generalManagerName}</p>
              <p className="text-xs text-gray-500">General Manager</p>
            </div>
          </div>
        </div>
        
        {/* Content Sections */}
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-sm mb-2">1. CONFIDENTIAL INFORMATION</h3>
            <p className="text-xs text-gray-700 mb-2 leading-relaxed">
              For purposes of this Agreement, "Confidential Information" shall include all information or material 
              that has or could have commercial value or other utility in the business in which the disclosing party is engaged.
            </p>
          </div>

          <div>
            <h3 className="font-medium text-sm mb-2">2. NON-DISCLOSURE OBLIGATIONS</h3>
            <p className="text-xs text-gray-700 leading-relaxed">
              The receiving party hereby agrees to hold and maintain all Confidential Information in strict confidence 
              and not disclose any information to third parties without written consent.
            </p>
          </div>

          <div>
            <h3 className="font-medium text-sm mb-2">3. TERM AND TERMINATION</h3>
            <p className="text-xs text-gray-700 leading-relaxed">
              This Agreement shall remain in effect for five (5) years from execution. 
              Confidentiality obligations shall survive termination.
            </p>
          </div>
        </div>

        {/* Signature Section */}
        <div className="pt-4 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-center">
              <h4 className="font-medium text-xs mb-1">{companyData.hqCompanyName}</h4>
              <div className="border-b border-gray-300 mb-2 pb-6 min-h-[40px] flex items-end justify-center">
                {companyData.ceoSignature && (
                  <img src={companyData.ceoSignature} alt="CEO Signature" className="h-8" />
                )}
              </div>
              <p className="font-medium text-xs">{companyData.hqCeoName}</p>
              <p className="text-xs text-gray-600">CEO</p>
              <p className="text-xs text-gray-500">Date: {currentDate}</p>
            </div>
            <div className="text-center">
              <h4 className="font-medium text-xs mb-1">{companyData.subsidiaryName}</h4>
              <div className="border-b border-gray-300 mb-2 pb-6 min-h-[40px]"></div>
              <p className="font-medium text-xs">{companyData.generalManagerName}</p>
              <p className="text-xs text-gray-600">General Manager</p>
              <p className="text-xs text-gray-500">Date: _______________</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderBOD = () => (
    <div className="space-y-4 p-6 bg-white text-sm">
      <div className="text-center pb-4 border-b border-gray-200">
        {companyData.logo && (
          <div className="flex justify-center mb-3">
            <img src={companyData.logo} alt="Company Logo" className="h-12 object-contain" />
          </div>
        )}
        <h1 className="text-xl font-semibold text-gray-900 mb-2">
          BOARD OF DIRECTORS RESOLUTION
        </h1>
        <p className="text-xs text-gray-600">{currentDate}</p>
      </div>
      
      <div className="space-y-4">
        <p className="text-sm">
          <strong>RESOLVED</strong>, that the Board of Directors of <strong>{companyData.hqCompanyName}</strong> 
          hereby authorizes the following actions:
        </p>
        
        <div className="p-3 border border-gray-200 rounded">
          <h3 className="font-medium text-xs mb-2">AUTHORIZATION</h3>
          <p className="text-xs text-gray-700 leading-relaxed">
            The Board authorizes <strong>{companyData.hqCeoName}</strong>, CEO, to enter into agreements 
            with <strong>{companyData.subsidiaryName}</strong> under the management of <strong>{companyData.generalManagerName}</strong>.
          </p>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <div className="border-b border-gray-300 mb-2 pb-4 min-h-[40px] flex items-end">
            {companyData.ceoSignature && (
              <img src={companyData.ceoSignature} alt="Signature" className="h-8" />
            )}
          </div>
          <p className="font-medium text-xs">{companyData.hqCeoName}, CEO</p>
          <p className="text-xs text-gray-600">Date: {currentDate}</p>
        </div>
      </div>
    </div>
  );

  const renderPaymentAuth = () => (
    <div className="space-y-4 p-6 bg-white text-sm">
      <div className="text-center pb-4 border-b border-gray-200">
        {companyData.logo && (
          <div className="flex justify-center mb-3">
            <img src={companyData.logo} alt="Company Logo" className="h-12 object-contain" />
          </div>
        )}
        <h1 className="text-xl font-semibold text-gray-900 mb-2">
          SPECIAL AUTHORIZATION FOR PAYMENT
        </h1>
        <p className="text-xs text-gray-600">{currentDate}</p>
      </div>
      
      <div className="space-y-4">
        <p className="text-sm text-gray-700">
          This document serves as special authorization for payment between <strong>{companyData.hqCompanyName}</strong> 
          and <strong>{companyData.subsidiaryName}</strong>.
        </p>
        
        <div className="p-3 border border-gray-200 rounded">
          <h3 className="font-medium text-xs mb-2">AUTHORIZATION DETAILS</h3>
          <p className="text-xs text-gray-700 leading-relaxed">
            <strong>{companyData.hqCeoName}</strong>, CEO, hereby authorizes 
            <strong> {companyData.generalManagerName}</strong>, General Manager, 
            to process payments as outlined in the attached documentation.
          </p>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <div className="border-b border-gray-300 mb-2 pb-4 min-h-[40px] flex items-end">
            {companyData.ceoSignature && (
              <img src={companyData.ceoSignature} alt="Signature" className="h-8" />
            )}
          </div>
          <p className="font-medium text-xs">{companyData.hqCeoName}, CEO</p>
          <p className="text-xs text-gray-600">{companyData.hqCompanyName}</p>
          <p className="text-xs text-gray-600">Date: {currentDate}</p>
        </div>
      </div>
    </div>
  );

  const renderRefundLetter = () => (
    <div className="space-y-4 p-6 bg-white text-sm">
      <div className="text-center pb-4 border-b border-gray-200">
        {companyData.logo && (
          <div className="flex justify-center mb-3">
            <img src={companyData.logo} alt="Company Logo" className="h-12 object-contain" />
          </div>
        )}
        <h1 className="text-xl font-semibold text-gray-900 mb-2">
          LETTER OF REFUND
        </h1>
        <p className="text-xs text-gray-600">{currentDate}</p>
      </div>
      
      <div className="space-y-3">
        <div className="space-y-2">
          <p className="text-xs text-gray-700">To: {companyData.subsidiaryName}</p>
          <p className="text-xs text-gray-700">Attention: {companyData.generalManagerName}, General Manager</p>
          
          <p className="text-xs text-gray-700 mt-4">Dear {companyData.generalManagerName},</p>
          
          <p className="text-xs text-gray-700 leading-relaxed">
            This letter serves as formal notification of refund approval from <strong>{companyData.hqCompanyName}</strong> 
            to <strong>{companyData.subsidiaryName}</strong>.
          </p>
          
          <p className="text-xs text-gray-700 leading-relaxed">
            We hereby acknowledge the request for refund and confirm that the amount will be processed 
            according to our standard refund policy and procedures.
          </p>

          <p className="text-xs text-gray-700 mt-4">Sincerely,</p>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <div className="border-b border-gray-300 mb-2 pb-4 min-h-[40px] flex items-end">
            {companyData.ceoSignature && (
              <img src={companyData.ceoSignature} alt="Signature" className="h-8" />
            )}
          </div>
          <p className="font-medium text-xs">{companyData.hqCeoName}, CEO</p>
          <p className="text-xs text-gray-600">{companyData.hqCompanyName}</p>
          <p className="text-xs text-gray-600">Date: {currentDate}</p>
        </div>
      </div>
    </div>
  );

  const renderPartnerContract = () => (
    <div className="space-y-4 p-6 bg-white text-sm">
      <div className="text-center pb-4 border-b border-gray-200">
        {companyData.logo && (
          <div className="flex justify-center mb-3">
            <img src={companyData.logo} alt="Company Logo" className="h-12 object-contain" />
          </div>
        )}
        <h1 className="text-xl font-semibold text-gray-900 mb-2">
          PARTNERSHIP AGREEMENT
        </h1>
        <p className="text-xs text-gray-600">{currentDate}</p>
      </div>
      
      <div className="space-y-4">
        <p className="text-sm text-gray-700">
          This Partnership Agreement is entered into between <strong>{companyData.hqCompanyName}</strong> 
          and various investors, effective as of {currentDate}.
        </p>
        
        <div className="p-3 border border-gray-200 rounded">
          <h3 className="font-medium text-xs mb-2">PARTNERSHIP TERMS</h3>
          <p className="text-xs text-gray-700 leading-relaxed">
            This agreement establishes the terms and conditions for the partnership between 
            the headquarters and investment partners.
          </p>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <div className="border-b border-gray-300 mb-2 pb-4 min-h-[40px] flex items-end">
            {companyData.ceoSignature && (
              <img src={companyData.ceoSignature} alt="Signature" className="h-8" />
            )}
          </div>
          <p className="font-medium text-xs">{companyData.hqCeoName}, CEO</p>
          <p className="text-xs text-gray-600">Date: {currentDate}</p>
        </div>
      </div>
    </div>
  );

  const renderPrestationContract = () => (
    <div className="space-y-4 p-6 bg-white text-sm">
      <div className="text-center pb-4 border-b border-gray-200">
        {companyData.logo && (
          <div className="flex justify-center mb-3">
            <img src={companyData.logo} alt="Company Logo" className="h-12 object-contain" />
          </div>
        )}
        <h1 className="text-xl font-semibold text-gray-900 mb-2">
          SERVICE AGREEMENT
        </h1>
        <p className="text-xs text-gray-600">{currentDate}</p>
      </div>
      
      <div className="space-y-4">
        <p className="text-sm text-gray-700">
          This Service Agreement is entered into between <strong>{companyData.subsidiaryName}</strong> 
          and <strong>Vanguard Services</strong>, effective as of {currentDate}.
        </p>
        
        <div className="p-3 border border-gray-200 rounded">
          <h3 className="font-medium text-xs mb-2">SERVICE TERMS</h3>
          <p className="text-xs text-gray-700 leading-relaxed">
            Vanguard Services will provide professional services to {companyData.subsidiaryName} 
            under the terms outlined in this agreement.
          </p>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="font-medium text-xs mb-2">{companyData.subsidiaryName}</p>
              <div className="border-b border-gray-300 mb-2 pb-4 min-h-[40px]"></div>
              <p className="font-medium text-xs">{companyData.generalManagerName}, General Manager</p>
              <p className="text-xs text-gray-600">Date: {currentDate}</p>
            </div>
            <div>
              <p className="font-medium text-xs mb-2">Vanguard Services</p>
              <div className="border-b border-gray-300 mb-2 pb-4 min-h-[40px]"></div>
              <p className="font-medium text-xs">Authorized Representative</p>
              <p className="text-xs text-gray-600">Date: {currentDate}</p>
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
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 min-h-96 max-w-4xl mx-auto" id="document-preview">
      <div className="p-6">
        {renderDocument()}
      </div>
    </div>
  );
};
