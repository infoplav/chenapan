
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
      <div className="space-y-8 p-8 bg-white">
        {/* Header */}
        <div className="text-center border-b pb-6">
          {companyData.lawFirmLogo && (
            <div className="flex justify-center mb-4">
              <img src={companyData.lawFirmLogo} alt="Law Firm Logo" className="h-16 object-contain" />
            </div>
          )}
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            NON-DISCLOSURE AGREEMENT
          </h1>
          <p className="text-gray-600">Date: {currentDate}</p>
        </div>
        
        {/* Parties Section */}
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="font-semibold text-lg mb-4 text-center">CONTRACTING PARTIES</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-4 border">
              <h4 className="font-semibold text-blue-800 mb-2">DISCLOSING PARTY</h4>
              <p className="font-bold text-lg">{companyData.hqCompanyName}</p>
              <p className="text-gray-600">A Delaware Corporation</p>
              <div className="mt-3 pt-3 border-t">
                <p className="text-sm text-gray-600">Represented by:</p>
                <p className="font-semibold">{companyData.hqCeoName}</p>
                <p className="text-sm text-gray-600">Chief Executive Officer</p>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 border">
              <h4 className="font-semibold text-green-800 mb-2">RECEIVING PARTY</h4>
              <p className="font-bold text-lg">{companyData.subsidiaryName}</p>
              <p className="text-gray-600">Subsidiary Organization</p>
              <div className="mt-3 pt-3 border-t">
                <p className="text-sm text-gray-600">Represented by:</p>
                <p className="font-semibold">{companyData.generalManagerName}</p>
                <p className="text-sm text-gray-600">General Manager</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Content Sections */}
        <div className="space-y-6">
          <div className="border-l-4 border-blue-500 pl-6">
            <h3 className="font-semibold text-lg mb-3">1. CONFIDENTIAL INFORMATION</h3>
            <p className="text-gray-700 mb-4">
              For purposes of this Agreement, "Confidential Information" shall include all information or material 
              that has or could have commercial value or other utility in the business in which the disclosing party 
              is engaged.
            </p>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>Technical data, trade secrets, and proprietary know-how</li>
              <li>Research, product plans, and development strategies</li>
              <li>Customer information, markets, and business intelligence</li>
              <li>Financial information and business methodologies</li>
            </ul>
          </div>

          <div className="border-l-4 border-green-500 pl-6">
            <h3 className="font-semibold text-lg mb-3">2. NON-DISCLOSURE OBLIGATIONS</h3>
            <p className="text-gray-700 mb-4">The receiving party hereby agrees to:</p>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>Hold and maintain all Confidential Information in strict confidence</li>
              <li>Not disclose any information to third parties without written consent</li>
              <li>Use information solely for evaluating business relationships</li>
              <li>Take reasonable precautions to protect confidentiality</li>
            </ul>
          </div>

          <div className="border-l-4 border-purple-500 pl-6">
            <h3 className="font-semibold text-lg mb-3">3. TERM AND TERMINATION</h3>
            <p className="text-gray-700">
              This Agreement shall remain in effect for a period of five (5) years from the date of execution, 
              unless terminated earlier by mutual written consent. The obligations of confidentiality shall survive termination.
            </p>
          </div>
        </div>

        {/* Signature Section */}
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="font-semibold text-lg text-center mb-6">EXECUTION</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-center">
              <h4 className="font-semibold mb-2">{companyData.hqCompanyName}</h4>
              <p className="text-gray-600 mb-4">Disclosing Party</p>
              <div className="border-b-2 border-gray-300 mb-4 pb-8 min-h-[60px] flex items-end justify-center">
                {companyData.ceoSignature && (
                  <img src={companyData.ceoSignature} alt="CEO Signature" className="h-12" />
                )}
              </div>
              <p className="font-semibold">{companyData.hqCeoName}</p>
              <p className="text-gray-600">Chief Executive Officer</p>
              <p className="text-gray-500 text-sm">Date: {currentDate}</p>
            </div>
            <div className="text-center">
              <h4 className="font-semibold mb-2">{companyData.subsidiaryName}</h4>
              <p className="text-gray-600 mb-4">Receiving Party</p>
              <div className="border-b-2 border-gray-300 mb-4 pb-8 min-h-[60px]"></div>
              <p className="font-semibold">{companyData.generalManagerName}</p>
              <p className="text-gray-600">General Manager</p>
              <p className="text-gray-500 text-sm">Date: _______________</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderBOD = () => (
    <div className="space-y-6 p-8 bg-white">
      <div className="text-center border-b pb-6">
        {companyData.logo && (
          <div className="flex justify-center mb-4">
            <img src={companyData.logo} alt="Company Logo" className="h-16 object-contain" />
          </div>
        )}
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          BOARD OF DIRECTORS RESOLUTION
        </h1>
        <p className="text-gray-600">Date: {currentDate}</p>
      </div>
      
      <div className="space-y-6">
        <p className="text-lg">
          <strong>RESOLVED</strong>, that the Board of Directors of <strong>{companyData.hqCompanyName}</strong> 
          hereby authorizes and directs the following actions:
        </p>
        
        <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-500">
          <h3 className="font-semibold mb-3">AUTHORIZATION</h3>
          <p className="text-gray-700">
            The Board hereby authorizes <strong>{companyData.hqCeoName}</strong>, CEO, to enter into agreements 
            and conduct business on behalf of the corporation with <strong>{companyData.subsidiaryName}</strong> 
            under the management of <strong>{companyData.generalManagerName}</strong>.
          </p>
        </div>

        <div className="bg-green-50 rounded-lg p-6 border-l-4 border-green-500">
          <h3 className="font-semibold mb-3">EFFECTIVE DATE</h3>
          <p className="text-gray-700">This resolution shall be effective immediately upon adoption.</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-6">
          <p className="font-semibold mb-4">CERTIFICATION</p>
          <p className="text-gray-700 mb-6">
            I hereby certify that the foregoing is a true and correct copy of a resolution duly adopted 
            by the Board of Directors of {companyData.hqCompanyName} on {currentDate}.
          </p>
          <div className="border-t pt-4">
            <p className="mb-2">_________________________</p>
            <p className="font-semibold">{companyData.hqCeoName}, CEO</p>
            {companyData.ceoSignature && (
              <img src={companyData.ceoSignature} alt="Signature" className="h-12 mt-4" />
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderPaymentAuth = () => (
    <div className="space-y-6 p-8 bg-white">
      <div className="text-center border-b pb-6">
        {companyData.logo && (
          <div className="flex justify-center mb-4">
            <img src={companyData.logo} alt="Company Logo" className="h-16 object-contain" />
          </div>
        )}
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          SPECIAL AUTHORIZATION FOR PAYMENT
        </h1>
        <p className="text-gray-600">Date: {currentDate}</p>
      </div>
      
      <div className="space-y-6">
        <p className="text-lg text-gray-700">
          This document serves as special authorization for payment between <strong>{companyData.hqCompanyName}</strong> 
          and <strong>{companyData.subsidiaryName}</strong>.
        </p>
        
        <div className="bg-green-50 rounded-lg p-6 border-l-4 border-green-500">
          <h3 className="font-semibold mb-3">AUTHORIZATION DETAILS</h3>
          <p className="text-gray-700">
            <strong>{companyData.hqCeoName}</strong>, CEO of {companyData.hqCompanyName}, hereby authorizes 
            <strong> {companyData.generalManagerName}</strong>, General Manager of {companyData.subsidiaryName}, 
            to process payments as outlined in the attached documentation.
          </p>
        </div>

        <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-500">
          <h3 className="font-semibold mb-3">TERMS AND CONDITIONS</h3>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>All payments must be documented and approved</li>
            <li>Maximum authorization amount as per company policy</li>
            <li>Monthly reporting required</li>
          </ul>
        </div>

        <div className="bg-gray-50 rounded-lg p-6">
          <p className="mb-4 font-semibold">Authorized by:</p>
          <div className="border-t pt-4">
            <p className="mb-2">_________________________</p>
            <p className="font-semibold">{companyData.hqCeoName}, CEO</p>
            <p className="text-gray-600">{companyData.hqCompanyName}</p>
            <p className="text-gray-600">Date: {currentDate}</p>
            {companyData.ceoSignature && (
              <img src={companyData.ceoSignature} alt="Signature" className="h-12 mt-4" />
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderRefundLetter = () => (
    <div className="space-y-6 p-8 bg-white">
      <div className="text-center border-b pb-6">
        {companyData.logo && (
          <div className="flex justify-center mb-4">
            <img src={companyData.logo} alt="Company Logo" className="h-16 object-contain" />
          </div>
        )}
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          LETTER OF REFUND
        </h1>
        <p className="text-gray-600">Date: {currentDate}</p>
      </div>
      
      <div className="space-y-6">
        <div className="space-y-4">
          <p className="text-gray-700">To: {companyData.subsidiaryName}</p>
          <p className="text-gray-700">Attention: {companyData.generalManagerName}, General Manager</p>
          
          <p className="text-gray-700 mt-6">Dear {companyData.generalManagerName},</p>
          
          <p className="text-gray-700">
            This letter serves as formal notification of refund approval from <strong>{companyData.hqCompanyName}</strong> 
            to <strong>{companyData.subsidiaryName}</strong>.
          </p>
          
          <div className="bg-orange-50 rounded-lg p-6 border-l-4 border-orange-500">
            <h3 className="font-semibold mb-3">REFUND DETAILS</h3>
            <p className="text-gray-700">
              We hereby acknowledge the request for refund and confirm that the amount will be processed 
              according to our standard refund policy and procedures.
            </p>
          </div>

          <p className="text-gray-700">
            Should you have any questions regarding this refund, please contact our finance department 
            at your earliest convenience.
          </p>

          <p className="text-gray-700 mt-6">Sincerely,</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-6">
          <div className="border-t pt-4">
            <p className="mb-2">_________________________</p>
            <p className="font-semibold">{companyData.hqCeoName}, CEO</p>
            <p className="text-gray-600">{companyData.hqCompanyName}</p>
            <p className="text-gray-600">Date: {currentDate}</p>
            {companyData.ceoSignature && (
              <img src={companyData.ceoSignature} alt="Signature" className="h-12 mt-4" />
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderPartnerContract = () => (
    <div className="space-y-6 p-8 bg-white">
      <div className="text-center border-b pb-6">
        {companyData.logo && (
          <div className="flex justify-center mb-4">
            <img src={companyData.logo} alt="Company Logo" className="h-16 object-contain" />
          </div>
        )}
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          PARTNERSHIP AGREEMENT
        </h1>
        <p className="text-gray-600">Date: {currentDate}</p>
      </div>
      
      <div className="space-y-6">
        <p className="text-lg text-gray-700">
          This Partnership Agreement is entered into between <strong>{companyData.hqCompanyName}</strong> 
          and various investors, effective as of {currentDate}.
        </p>
        
        <div className="bg-purple-50 rounded-lg p-6 border-l-4 border-purple-500">
          <h3 className="font-semibold mb-3">PARTNERSHIP TERMS</h3>
          <p className="text-gray-700">
            This agreement establishes the terms and conditions for the partnership between 
            the headquarters and investment partners.
          </p>
        </div>

        <div className="bg-indigo-50 rounded-lg p-6 border-l-4 border-indigo-500">
          <h3 className="font-semibold mb-3">RESPONSIBILITIES</h3>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Strategic planning and execution</li>
            <li>Financial reporting and transparency</li>
            <li>Regular partnership meetings</li>
          </ul>
        </div>

        <div className="bg-gray-50 rounded-lg p-6">
          <p className="mb-4 font-semibold">On behalf of {companyData.hqCompanyName}:</p>
          <div className="border-t pt-4">
            <p className="mb-2">_________________________</p>
            <p className="font-semibold">{companyData.hqCeoName}, CEO</p>
            <p className="text-gray-600">Date: {currentDate}</p>
            {companyData.ceoSignature && (
              <img src={companyData.ceoSignature} alt="Signature" className="h-12 mt-4" />
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderPrestationContract = () => (
    <div className="space-y-6 p-8 bg-white">
      <div className="text-center border-b pb-6">
        {companyData.logo && (
          <div className="flex justify-center mb-4">
            <img src={companyData.logo} alt="Company Logo" className="h-16 object-contain" />
          </div>
        )}
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          SERVICE AGREEMENT
        </h1>
        <p className="text-gray-600">Date: {currentDate}</p>
      </div>
      
      <div className="space-y-6">
        <p className="text-lg text-gray-700">
          This Service Agreement is entered into between <strong>{companyData.subsidiaryName}</strong> 
          and <strong>Vanguard Services</strong>, effective as of {currentDate}.
        </p>
        
        <div className="bg-teal-50 rounded-lg p-6 border-l-4 border-teal-500">
          <h3 className="font-semibold mb-3">SERVICE TERMS</h3>
          <p className="text-gray-700">
            Vanguard Services will provide professional services to {companyData.subsidiaryName} 
            under the terms outlined in this agreement.
          </p>
        </div>

        <div className="bg-cyan-50 rounded-lg p-6 border-l-4 border-cyan-500">
          <h3 className="font-semibold mb-3">DELIVERABLES</h3>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Professional consulting services</li>
            <li>Regular progress reports</li>
            <li>Quality assurance and support</li>
          </ul>
        </div>

        <div className="bg-gray-50 rounded-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="font-semibold mb-4">{companyData.subsidiaryName}</p>
              <div className="border-t pt-4">
                <p className="mb-2">_________________________</p>
                <p className="font-semibold">{companyData.generalManagerName}, General Manager</p>
                <p className="text-gray-600">Date: {currentDate}</p>
              </div>
            </div>
            <div>
              <p className="font-semibold mb-4">Vanguard Services</p>
              <div className="border-t pt-4">
                <p className="mb-2">_________________________</p>
                <p className="font-semibold">Authorized Representative</p>
                <p className="text-gray-600">Date: {currentDate}</p>
              </div>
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
