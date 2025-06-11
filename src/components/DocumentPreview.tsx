import { format } from "date-fns";

interface CompanyData {
  logo: string;
  hqCompanyName: string;
  hqCeoName: string;
  subsidiaryName: string;
  generalManagerName: string;
  ceoSignature: string;
  brandColor: string;
}

interface DocumentPreviewProps {
  documentType: string;
  companyData: CompanyData;
  documentData: any;
}

export const DocumentPreview = ({ documentType, companyData, documentData }: DocumentPreviewProps) => {
  const currentDate = format(new Date(), 'MMMM dd, yyyy');

  const renderNDA = () => (
    <div className="space-y-10">
      {/* Professional Header */}
      <div className="text-center border-b-4 pb-8" style={{ borderColor: companyData.brandColor }}>
        <div className="bg-gradient-to-r from-slate-50 to-white rounded-2xl p-8 mb-6 shadow-sm">
          <h1 className="text-4xl font-light mb-4" style={{ color: companyData.brandColor }}>
            NON-DISCLOSURE AGREEMENT
          </h1>
          <div className="bg-white rounded-xl p-4 inline-block border border-gray-200 shadow-sm">
            <p className="text-base font-semibold text-gray-600">
              Document Date: <span className="text-gray-900 font-bold">{currentDate}</span>
            </p>
          </div>
        </div>
      </div>
      
      {/* Parties Section */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-200 shadow-lg">
        <h3 className="font-bold text-blue-900 text-2xl mb-6 text-center">CONTRACTING PARTIES</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl p-8 border border-blue-100 shadow-md">
            <div className="text-center mb-4">
              <div className="w-16 h-16 rounded-full mx-auto mb-4" style={{ backgroundColor: companyData.brandColor + '20' }}>
                <div className="w-full h-full rounded-full flex items-center justify-center" style={{ backgroundColor: companyData.brandColor }}>
                  <span className="text-white font-bold text-xl">D</span>
                </div>
              </div>
              <h4 className="font-bold text-blue-800 text-lg">DISCLOSING PARTY</h4>
            </div>
            <div className="space-y-3 text-center">
              <p className="font-bold text-xl text-gray-900">{companyData.hqCompanyName}</p>
              <p className="text-gray-600">A Delaware Corporation</p>
              <p className="text-sm text-gray-500">Represented by:</p>
              <p className="font-semibold text-blue-700">{companyData.hqCeoName}</p>
              <p className="text-sm text-gray-600">Chief Executive Officer</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-8 border border-blue-100 shadow-md">
            <div className="text-center mb-4">
              <div className="w-16 h-16 bg-emerald-100 rounded-full mx-auto mb-4">
                <div className="w-full h-full bg-emerald-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">R</span>
                </div>
              </div>
              <h4 className="font-bold text-emerald-800 text-lg">RECEIVING PARTY</h4>
            </div>
            <div className="space-y-3 text-center">
              <p className="font-bold text-xl text-gray-900">{companyData.subsidiaryName}</p>
              <p className="text-gray-600">Subsidiary Organization</p>
              <p className="text-sm text-gray-500">Represented by:</p>
              <p className="font-semibold text-emerald-700">{companyData.generalManagerName}</p>
              <p className="text-sm text-gray-600">General Manager</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Content Sections */}
      <div className="space-y-8">
        <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
          <div className="flex items-center mb-6">
            <div className="w-8 h-8 rounded-full mr-4" style={{ backgroundColor: companyData.brandColor }}>
              <span className="text-white font-bold text-sm flex items-center justify-center h-full">1</span>
            </div>
            <h3 className="font-bold text-2xl text-gray-900">CONFIDENTIAL INFORMATION</h3>
          </div>
          <div className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-6 border-l-4" style={{ borderColor: companyData.brandColor }}>
            <p className="text-gray-700 leading-relaxed text-lg">
              For purposes of this Agreement, <strong>"Confidential Information"</strong> shall include all information or material 
              that has or could have commercial value or other utility in the business in which the disclosing party 
              is engaged. This includes, but is not limited to:
            </p>
            <ul className="list-disc pl-8 mt-4 space-y-2 text-gray-700">
              <li>Technical data, trade secrets, and proprietary know-how</li>
              <li>Research, product plans, and development strategies</li>
              <li>Customer information, markets, and business intelligence</li>
              <li>Financial information and business methodologies</li>
              <li>Software, algorithms, and technological processes</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
          <div className="flex items-center mb-6">
            <div className="w-8 h-8 bg-emerald-600 rounded-full mr-4">
              <span className="text-white font-bold text-sm flex items-center justify-center h-full">2</span>
            </div>
            <h3 className="font-bold text-2xl text-gray-900">NON-DISCLOSURE OBLIGATIONS</h3>
          </div>
          <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl p-6 border-l-4 border-emerald-500">
            <p className="text-gray-700 leading-relaxed text-lg mb-4">
              The receiving party hereby agrees to:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-4 border border-emerald-200">
                <h4 className="font-semibold text-emerald-800 mb-2">🔒 Confidentiality</h4>
                <p className="text-sm text-gray-700">Hold and maintain all Confidential Information in strict confidence</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-emerald-200">
                <h4 className="font-semibold text-emerald-800 mb-2">🚫 Non-Disclosure</h4>
                <p className="text-sm text-gray-700">Not disclose any information to third parties without written consent</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-emerald-200">
                <h4 className="font-semibold text-emerald-800 mb-2">🎯 Limited Use</h4>
                <p className="text-sm text-gray-700">Use information solely for evaluating business relationships</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-emerald-200">
                <h4 className="font-semibold text-emerald-800 mb-2">🛡️ Protection</h4>
                <p className="text-sm text-gray-700">Take reasonable precautions to protect confidentiality</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
          <div className="flex items-center mb-6">
            <div className="w-8 h-8 bg-purple-600 rounded-full mr-4">
              <span className="text-white font-bold text-sm flex items-center justify-center h-full">3</span>
            </div>
            <h3 className="font-bold text-2xl text-gray-900">TERM AND TERMINATION</h3>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 border-l-4 border-purple-500">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="bg-white rounded-lg p-6 border border-purple-200">
                <h4 className="font-bold text-purple-800 text-xl mb-2">5 Years</h4>
                <p className="text-sm text-gray-600">Agreement Duration</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-purple-200">
                <h4 className="font-bold text-purple-800 text-xl mb-2">Immediate</h4>
                <p className="text-sm text-gray-600">Effective Date</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-purple-200">
                <h4 className="font-bold text-purple-800 text-xl mb-2">Survives</h4>
                <p className="text-sm text-gray-600">Post-Termination</p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg mt-6">
              This Agreement shall remain in effect for a period of five (5) years from the date of execution, 
              unless terminated earlier by mutual written consent. The obligations of confidentiality shall survive termination.
            </p>
          </div>
        </div>
      </div>

      {/* Professional Signature Section */}
      <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-10 border-2 border-gray-200 shadow-xl">
        <h3 className="font-bold text-2xl text-gray-900 text-center mb-8">EXECUTION</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-md">
            <div className="text-center mb-6">
              <h4 className="font-bold text-xl text-gray-900 mb-2">{companyData.hqCompanyName}</h4>
              <p className="text-gray-600">Disclosing Party</p>
            </div>
            <div className="border-b-3 border-gray-300 mb-6 pb-8 min-h-[80px] flex items-end">
              {companyData.ceoSignature && (
                <img src={companyData.ceoSignature} alt="CEO Signature" className="h-16 mx-auto" />
              )}
            </div>
            <div className="text-center space-y-2">
              <p className="font-semibold text-lg text-gray-800">{companyData.hqCeoName}</p>
              <p className="text-gray-600">Chief Executive Officer</p>
              <p className="text-sm text-gray-500">Date: {currentDate}</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-md">
            <div className="text-center mb-6">
              <h4 className="font-bold text-xl text-gray-900 mb-2">{companyData.subsidiaryName}</h4>
              <p className="text-gray-600">Receiving Party</p>
            </div>
            <div className="border-b-3 border-gray-300 mb-6 pb-8 min-h-[80px]"></div>
            <div className="text-center space-y-2">
              <p className="font-semibold text-lg text-gray-800">{companyData.generalManagerName}</p>
              <p className="text-gray-600">General Manager</p>
              <p className="text-sm text-gray-500">Date: _______________</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderBOD = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold" style={{ color: companyData.brandColor }}>
          BOARD OF DIRECTORS RESOLUTION
        </h1>
        <p className="text-sm text-muted-foreground mt-2">Date: {currentDate}</p>
      </div>
      
      <div className="space-y-4 text-sm leading-relaxed">
        <p>
          <strong>RESOLVED</strong>, that the Board of Directors of <strong>{companyData.hqCompanyName}</strong> 
          hereby authorizes and directs the following actions:
        </p>
        
        <div>
          <h3 className="font-semibold mb-2">AUTHORIZATION</h3>
          <p>
            The Board hereby authorizes <strong>{companyData.hqCeoName}</strong>, CEO, to enter into agreements 
            and conduct business on behalf of the corporation with <strong>{companyData.subsidiaryName}</strong> 
            under the management of <strong>{companyData.generalManagerName}</strong>.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-2">EFFECTIVE DATE</h3>
          <p>This resolution shall be effective immediately upon adoption.</p>
        </div>
      </div>

      <div className="mt-8">
        <p className="font-semibold">CERTIFICATION</p>
        <p className="text-sm mt-2">
          I hereby certify that the foregoing is a true and correct copy of a resolution duly adopted 
          by the Board of Directors of {companyData.hqCompanyName} on {currentDate}.
        </p>
        <br />
        <p>_________________________</p>
        <p>{companyData.hqCeoName}, CEO</p>
        {companyData.ceoSignature && (
          <img src={companyData.ceoSignature} alt="Signature" className="h-12 mt-2" />
        )}
      </div>
    </div>
  );

  const renderPaymentAuth = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold" style={{ color: companyData.brandColor }}>
          SPECIAL AUTHORIZATION FOR PAYMENT
        </h1>
        <p className="text-sm text-muted-foreground mt-2">Date: {currentDate}</p>
      </div>
      
      <div className="space-y-4 text-sm leading-relaxed">
        <p>
          This document serves as special authorization for payment between <strong>{companyData.hqCompanyName}</strong> 
          and <strong>{companyData.subsidiaryName}</strong>.
        </p>
        
        <div>
          <h3 className="font-semibold mb-2">AUTHORIZATION DETAILS</h3>
          <p>
            <strong>{companyData.hqCeoName}</strong>, CEO of {companyData.hqCompanyName}, hereby authorizes 
            <strong> {companyData.generalManagerName}</strong>, General Manager of {companyData.subsidiaryName}, 
            to process payments as outlined in the attached documentation.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-2">TERMS AND CONDITIONS</h3>
          <ul className="list-disc pl-6 space-y-1">
            <li>All payments must be documented and approved</li>
            <li>Maximum authorization amount as per company policy</li>
            <li>Monthly reporting required</li>
          </ul>
        </div>
      </div>

      <div className="mt-8">
        <p>Authorized by:</p>
        <br />
        <p>_________________________</p>
        <p>{companyData.hqCeoName}, CEO</p>
        <p>{companyData.hqCompanyName}</p>
        <p>Date: {currentDate}</p>
        {companyData.ceoSignature && (
          <img src={companyData.ceoSignature} alt="Signature" className="h-12 mt-2" />
        )}
      </div>
    </div>
  );

  const renderRefundLetter = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold" style={{ color: companyData.brandColor }}>
          LETTER OF REFUND
        </h1>
        <p className="text-sm text-muted-foreground mt-2">Date: {currentDate}</p>
      </div>
      
      <div className="space-y-4 text-sm leading-relaxed">
        <p>To: {companyData.subsidiaryName}</p>
        <p>Attention: {companyData.generalManagerName}, General Manager</p>
        
        <p>Dear {companyData.generalManagerName},</p>
        
        <p>
          This letter serves as formal notification of refund approval from <strong>{companyData.hqCompanyName}</strong> 
          to <strong>{companyData.subsidiaryName}</strong>.
        </p>
        
        <div>
          <h3 className="font-semibold mb-2">REFUND DETAILS</h3>
          <p>
            We hereby acknowledge the request for refund and confirm that the amount will be processed 
            according to our standard refund policy and procedures.
          </p>
        </div>

        <p>
          Should you have any questions regarding this refund, please contact our finance department 
          at your earliest convenience.
        </p>

        <p>Sincerely,</p>
      </div>

      <div className="mt-8">
        <p>_________________________</p>
        <p>{companyData.hqCeoName}, CEO</p>
        <p>{companyData.hqCompanyName}</p>
        <p>Date: {currentDate}</p>
        {companyData.ceoSignature && (
          <img src={companyData.ceoSignature} alt="Signature" className="h-12 mt-2" />
        )}
      </div>
    </div>
  );

  const renderPartnerContract = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold" style={{ color: companyData.brandColor }}>
          PARTNERSHIP AGREEMENT
        </h1>
        <p className="text-sm text-muted-foreground mt-2">Date: {currentDate}</p>
      </div>
      
      <div className="space-y-4 text-sm leading-relaxed">
        <p>
          This Partnership Agreement is entered into between <strong>{companyData.hqCompanyName}</strong> 
          and various investors, effective as of {currentDate}.
        </p>
        
        <div>
          <h3 className="font-semibold mb-2">PARTNERSHIP TERMS</h3>
          <p>
            This agreement establishes the terms and conditions for the partnership between 
            the headquarters and investment partners.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-2">RESPONSIBILITIES</h3>
          <ul className="list-disc pl-6 space-y-1">
            <li>Strategic planning and execution</li>
            <li>Financial reporting and transparency</li>
            <li>Regular partnership meetings</li>
          </ul>
        </div>
      </div>

      <div className="mt-8">
        <p>On behalf of {companyData.hqCompanyName}:</p>
        <br />
        <p>_________________________</p>
        <p>{companyData.hqCeoName}, CEO</p>
        <p>Date: {currentDate}</p>
        {companyData.ceoSignature && (
          <img src={companyData.ceoSignature} alt="Signature" className="h-12 mt-2" />
        )}
      </div>
    </div>
  );

  const renderPrestationContract = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold" style={{ color: companyData.brandColor }}>
          SERVICE AGREEMENT
        </h1>
        <p className="text-sm text-muted-foreground mt-2">Date: {currentDate}</p>
      </div>
      
      <div className="space-y-4 text-sm leading-relaxed">
        <p>
          This Service Agreement is entered into between <strong>{companyData.subsidiaryName}</strong> 
          and <strong>Vanguard Services</strong>, effective as of {currentDate}.
        </p>
        
        <div>
          <h3 className="font-semibold mb-2">SERVICE TERMS</h3>
          <p>
            Vanguard Services will provide professional services to {companyData.subsidiaryName} 
            under the terms outlined in this agreement.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-2">DELIVERABLES</h3>
          <ul className="list-disc pl-6 space-y-1">
            <li>Professional consulting services</li>
            <li>Regular progress reports</li>
            <li>Quality assurance and support</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-8">
        <div>
          <p className="font-semibold">{companyData.subsidiaryName}</p>
          <br />
          <p>_________________________</p>
          <p>{companyData.generalManagerName}, General Manager</p>
          <p>Date: {currentDate}</p>
        </div>
        <div>
          <p className="font-semibold">Vanguard Services</p>
          <br />
          <p>_________________________</p>
          <p>Authorized Representative</p>
          <p>Date: {currentDate}</p>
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
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 min-h-96 max-w-5xl mx-auto" id="document-preview">
      {companyData.logo && (
        <div className="flex justify-center pt-8 mb-6">
          <div className="bg-gradient-to-r from-gray-50 to-white rounded-2xl p-6 border border-gray-200 shadow-sm">
            <img src={companyData.logo} alt="Company Logo" className="h-20 object-contain" />
          </div>
        </div>
      )}
      <div className="p-10">
        {renderDocument()}
      </div>
    </div>
  );
};
