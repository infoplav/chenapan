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
    const lawFirmColor = companyData.lawFirmColor || '#1e40af';
    
    return (
      <div className="space-y-10 bg-gradient-to-br from-slate-50 to-blue-50 p-8 rounded-3xl border-2 border-blue-100">
        {/* Professional Header with Law Firm Branding */}
        <div className="text-center border-b-4 pb-8" style={{ borderColor: lawFirmColor }}>
          <div className="bg-white rounded-3xl p-10 mb-8 shadow-xl border border-blue-200">
            {companyData.lawFirmLogo && (
              <div className="flex justify-center mb-6">
                <div className="bg-gradient-to-r from-white to-blue-50 rounded-2xl p-6 border border-blue-200 shadow-lg">
                  <img src={companyData.lawFirmLogo} alt="Law Firm Logo" className="h-20 object-contain" />
                </div>
              </div>
            )}
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-800 to-blue-600 bg-clip-text text-transparent">
              NON-DISCLOSURE AGREEMENT
            </h1>
            <div className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl p-6 inline-block border-2 border-blue-300 shadow-lg">
              <p className="text-lg font-bold text-blue-900">
                Document Date: <span className="text-blue-700 font-black">{currentDate}</span>
              </p>
            </div>
          </div>
        </div>
        
        {/* Enhanced Parties Section */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-3xl p-10 border-2 border-blue-300 shadow-2xl">
          <div className="text-center mb-8">
            <h3 className="font-black text-blue-900 text-3xl bg-gradient-to-r from-blue-800 to-indigo-700 bg-clip-text text-transparent">
              CONTRACTING PARTIES
            </h3>
            <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="bg-white rounded-2xl p-10 border-2 border-blue-200 shadow-xl transform hover:scale-105 transition-transform">
              <div className="text-center mb-6">
                <div className="w-20 h-20 rounded-full mx-auto mb-6 bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg">
                  <div className="w-full h-full rounded-full flex items-center justify-center">
                    <span className="text-white font-black text-2xl">D</span>
                  </div>
                </div>
                <h4 className="font-black text-blue-800 text-xl bg-gradient-to-r from-blue-700 to-blue-600 bg-clip-text text-transparent">
                  DISCLOSING PARTY
                </h4>
              </div>
              <div className="space-y-4 text-center">
                <p className="font-black text-2xl text-gray-900">{companyData.hqCompanyName}</p>
                <p className="text-blue-600 font-semibold">A Delaware Corporation</p>
                <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                  <p className="text-sm text-blue-700 font-medium">Represented by:</p>
                  <p className="font-bold text-blue-800 text-lg">{companyData.hqCeoName}</p>
                  <p className="text-sm text-blue-600 font-medium">Chief Executive Officer</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-10 border-2 border-emerald-200 shadow-xl transform hover:scale-105 transition-transform">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-full mx-auto mb-6 shadow-lg">
                  <div className="w-full h-full rounded-full flex items-center justify-center">
                    <span className="text-white font-black text-2xl">R</span>
                  </div>
                </div>
                <h4 className="font-black text-emerald-800 text-xl bg-gradient-to-r from-emerald-700 to-emerald-600 bg-clip-text text-transparent">
                  RECEIVING PARTY
                </h4>
              </div>
              <div className="space-y-4 text-center">
                <p className="font-black text-2xl text-gray-900">{companyData.subsidiaryName}</p>
                <p className="text-emerald-600 font-semibold">Subsidiary Organization</p>
                <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
                  <p className="text-sm text-emerald-700 font-medium">Represented by:</p>
                  <p className="font-bold text-emerald-800 text-lg">{companyData.generalManagerName}</p>
                  <p className="text-sm text-emerald-600 font-medium">General Manager</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Enhanced Content Sections */}
        <div className="space-y-10">
          <div className="bg-white rounded-3xl p-10 border-2 border-blue-200 shadow-2xl">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 rounded-full mr-6 bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg">
                <span className="text-white font-black text-lg flex items-center justify-center h-full">1</span>
              </div>
              <h3 className="font-black text-3xl bg-gradient-to-r from-blue-800 to-blue-600 bg-clip-text text-transparent">
                CONFIDENTIAL INFORMATION
              </h3>
            </div>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border-l-8 border-blue-500 shadow-lg">
              <p className="text-gray-800 leading-relaxed text-lg font-medium mb-6">
                For purposes of this Agreement, <strong className="text-blue-800">"Confidential Information"</strong> shall include all information or material 
                that has or could have commercial value or other utility in the business in which the disclosing party 
                is engaged. This includes, but is not limited to:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Technical data, trade secrets, and proprietary know-how",
                  "Research, product plans, and development strategies", 
                  "Customer information, markets, and business intelligence",
                  "Financial information and business methodologies",
                  "Software, algorithms, and technological processes"
                ].map((item, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 border border-blue-200 shadow-md">
                    <div className="flex items-center">
                      <div className="w-6 h-6 bg-blue-500 rounded-full mr-3 flex items-center justify-center">
                        <span className="text-white text-xs font-bold">✓</span>
                      </div>
                      <p className="text-gray-700 font-medium text-sm">{item}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-10 border-2 border-emerald-200 shadow-2xl">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-full mr-6 shadow-lg">
                <span className="text-white font-black text-lg flex items-center justify-center h-full">2</span>
              </div>
              <h3 className="font-black text-3xl bg-gradient-to-r from-emerald-800 to-emerald-600 bg-clip-text text-transparent">
                NON-DISCLOSURE OBLIGATIONS
              </h3>
            </div>
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-8 border-l-8 border-emerald-500 shadow-lg">
              <p className="text-gray-800 leading-relaxed text-lg font-medium mb-8">
                The receiving party hereby agrees to:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { icon: "🔒", title: "Confidentiality", desc: "Hold and maintain all Confidential Information in strict confidence" },
                  { icon: "🚫", title: "Non-Disclosure", desc: "Not disclose any information to third parties without written consent" },
                  { icon: "🎯", title: "Limited Use", desc: "Use information solely for evaluating business relationships" },
                  { icon: "🛡️", title: "Protection", desc: "Take reasonable precautions to protect confidentiality" }
                ].map((obligation, index) => (
                  <div key={index} className="bg-white rounded-2xl p-6 border-2 border-emerald-200 shadow-lg hover:shadow-xl transition-shadow">
                    <div className="text-center mb-4">
                      <span className="text-4xl">{obligation.icon}</span>
                    </div>
                    <h4 className="font-bold text-emerald-800 mb-3 text-center text-lg">{obligation.title}</h4>
                    <p className="text-gray-700 text-center font-medium">{obligation.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-10 border-2 border-purple-200 shadow-2xl">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full mr-6 shadow-lg">
                <span className="text-white font-black text-lg flex items-center justify-center h-full">3</span>
              </div>
              <h3 className="font-black text-3xl bg-gradient-to-r from-purple-800 to-purple-600 bg-clip-text text-transparent">
                TERM AND TERMINATION
              </h3>
            </div>
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-8 border-l-8 border-purple-500 shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-8">
                {[
                  { value: "5 Years", label: "Agreement Duration", color: "purple" },
                  { value: "Immediate", label: "Effective Date", color: "blue" },
                  { value: "Survives", label: "Post-Termination", color: "indigo" }
                ].map((term, index) => (
                  <div key={index} className="bg-white rounded-2xl p-8 border-2 border-purple-200 shadow-lg">
                    <h4 className="font-black text-purple-800 text-2xl mb-2">{term.value}</h4>
                    <p className="text-gray-600 font-medium">{term.label}</p>
                  </div>
                ))}
              </div>
              <p className="text-gray-800 leading-relaxed text-lg font-medium text-center">
                This Agreement shall remain in effect for a period of five (5) years from the date of execution, 
                unless terminated earlier by mutual written consent. The obligations of confidentiality shall survive termination.
              </p>
            </div>
          </div>
        </div>

        {/* Enhanced Signature Section */}
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-12 border-4 border-blue-300 shadow-2xl">
          <h3 className="font-black text-3xl text-center mb-12 bg-gradient-to-r from-blue-800 to-indigo-700 bg-clip-text text-transparent">
            EXECUTION
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="bg-white rounded-2xl p-10 border-2 border-blue-200 shadow-xl">
              <div className="text-center mb-8">
                <h4 className="font-black text-2xl text-gray-900 mb-3">{companyData.hqCompanyName}</h4>
                <p className="text-blue-600 font-semibold text-lg">Disclosing Party</p>
              </div>
              <div className="border-b-4 border-blue-300 mb-8 pb-12 min-h-[100px] flex items-end">
                {companyData.ceoSignature && (
                  <img src={companyData.ceoSignature} alt="CEO Signature" className="h-20 mx-auto" />
                )}
              </div>
              <div className="text-center space-y-3">
                <p className="font-bold text-xl text-gray-800">{companyData.hqCeoName}</p>
                <p className="text-blue-600 font-semibold">Chief Executive Officer</p>
                <p className="text-gray-500 font-medium">Date: {currentDate}</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-10 border-2 border-emerald-200 shadow-xl">
              <div className="text-center mb-8">
                <h4 className="font-black text-2xl text-gray-900 mb-3">{companyData.subsidiaryName}</h4>
                <p className="text-emerald-600 font-semibold text-lg">Receiving Party</p>
              </div>
              <div className="border-b-4 border-emerald-300 mb-8 pb-12 min-h-[100px]"></div>
              <div className="text-center space-y-3">
                <p className="font-bold text-xl text-gray-800">{companyData.generalManagerName}</p>
                <p className="text-emerald-600 font-semibold">General Manager</p>
                <p className="text-gray-500 font-medium">Date: _______________</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderBOD = () => (
    <div className="space-y-6 bg-gradient-to-br from-gray-50 to-slate-100 p-8 rounded-2xl border border-gray-200">
      <div className="text-center bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
        {companyData.logo && (
          <div className="flex justify-center mb-6">
            <img src={companyData.logo} alt="Company Logo" className="h-16 object-contain" />
          </div>
        )}
        <h1 className="text-3xl font-bold mb-4 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
          BOARD OF DIRECTORS RESOLUTION
        </h1>
        <p className="text-gray-600 font-medium">Date: {currentDate}</p>
      </div>
      
      <div className="space-y-6 text-sm leading-relaxed bg-white rounded-2xl p-8 shadow-lg">
        <p className="text-lg">
          <strong>RESOLVED</strong>, that the Board of Directors of <strong>{companyData.hqCompanyName}</strong> 
          hereby authorizes and directs the following actions:
        </p>
        
        <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
          <h3 className="font-semibold mb-3 text-blue-800 text-lg">AUTHORIZATION</h3>
          <p className="text-gray-700">
            The Board hereby authorizes <strong>{companyData.hqCeoName}</strong>, CEO, to enter into agreements 
            and conduct business on behalf of the corporation with <strong>{companyData.subsidiaryName}</strong> 
            under the management of <strong>{companyData.generalManagerName}</strong>.
          </p>
        </div>

        <div className="bg-green-50 rounded-xl p-6 border border-green-200">
          <h3 className="font-semibold mb-3 text-green-800 text-lg">EFFECTIVE DATE</h3>
          <p className="text-gray-700">This resolution shall be effective immediately upon adoption.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <p className="font-semibold text-lg mb-4">CERTIFICATION</p>
        <p className="text-gray-700 mb-6">
          I hereby certify that the foregoing is a true and correct copy of a resolution duly adopted 
          by the Board of Directors of {companyData.hqCompanyName} on {currentDate}.
        </p>
        <div className="border-t-2 border-gray-300 pt-6">
          <p className="mb-2">_________________________</p>
          <p className="font-semibold">{companyData.hqCeoName}, CEO</p>
          {companyData.ceoSignature && (
            <img src={companyData.ceoSignature} alt="Signature" className="h-12 mt-4" />
          )}
        </div>
      </div>
    </div>
  );

  const renderPaymentAuth = () => (
    <div className="space-y-6 bg-gradient-to-br from-green-50 to-emerald-100 p-8 rounded-2xl border border-green-200">
      <div className="text-center bg-white rounded-2xl p-8 shadow-lg border border-green-200">
        {companyData.logo && (
          <div className="flex justify-center mb-6">
            <img src={companyData.logo} alt="Company Logo" className="h-16 object-contain" />
          </div>
        )}
        <h1 className="text-3xl font-bold mb-4 bg-gradient-to-r from-green-800 to-green-600 bg-clip-text text-transparent">
          SPECIAL AUTHORIZATION FOR PAYMENT
        </h1>
        <p className="text-green-600 font-medium">Date: {currentDate}</p>
      </div>
      
      <div className="space-y-6 bg-white rounded-2xl p-8 shadow-lg">
        <p className="text-lg text-gray-700">
          This document serves as special authorization for payment between <strong>{companyData.hqCompanyName}</strong> 
          and <strong>{companyData.subsidiaryName}</strong>.
        </p>
        
        <div className="bg-green-50 rounded-xl p-6 border border-green-200">
          <h3 className="font-semibold mb-3 text-green-800 text-lg">AUTHORIZATION DETAILS</h3>
          <p className="text-gray-700">
            <strong>{companyData.hqCeoName}</strong>, CEO of {companyData.hqCompanyName}, hereby authorizes 
            <strong> {companyData.generalManagerName}</strong>, General Manager of {companyData.subsidiaryName}, 
            to process payments as outlined in the attached documentation.
          </p>
        </div>

        <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
          <h3 className="font-semibold mb-3 text-blue-800 text-lg">TERMS AND CONDITIONS</h3>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>All payments must be documented and approved</li>
            <li>Maximum authorization amount as per company policy</li>
            <li>Monthly reporting required</li>
          </ul>
        </div>

        <div className="border-t-2 border-gray-300 pt-6">
          <p className="mb-4 font-semibold">Authorized by:</p>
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
  );

  const renderRefundLetter = () => (
    <div className="space-y-6 bg-gradient-to-br from-orange-50 to-red-100 p-8 rounded-2xl border border-orange-200">
      <div className="text-center bg-white rounded-2xl p-8 shadow-lg border border-orange-200">
        {companyData.logo && (
          <div className="flex justify-center mb-6">
            <img src={companyData.logo} alt="Company Logo" className="h-16 object-contain" />
          </div>
        )}
        <h1 className="text-3xl font-bold mb-4 bg-gradient-to-r from-orange-800 to-red-600 bg-clip-text text-transparent">
          LETTER OF REFUND
        </h1>
        <p className="text-orange-600 font-medium">Date: {currentDate}</p>
      </div>
      
      <div className="space-y-6 bg-white rounded-2xl p-8 shadow-lg">
        <div className="space-y-4">
          <p className="text-gray-700">To: {companyData.subsidiaryName}</p>
          <p className="text-gray-700">Attention: {companyData.generalManagerName}, General Manager</p>
          
          <p className="text-gray-700 mt-6">Dear {companyData.generalManagerName},</p>
          
          <p className="text-gray-700">
            This letter serves as formal notification of refund approval from <strong>{companyData.hqCompanyName}</strong> 
            to <strong>{companyData.subsidiaryName}</strong>.
          </p>
          
          <div className="bg-orange-50 rounded-xl p-6 border border-orange-200">
            <h3 className="font-semibold mb-3 text-orange-800 text-lg">REFUND DETAILS</h3>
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

        <div className="border-t-2 border-gray-300 pt-6">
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
  );

  const renderPartnerContract = () => (
    <div className="space-y-6 bg-gradient-to-br from-purple-50 to-indigo-100 p-8 rounded-2xl border border-purple-200">
      <div className="text-center bg-white rounded-2xl p-8 shadow-lg border border-purple-200">
        {companyData.logo && (
          <div className="flex justify-center mb-6">
            <img src={companyData.logo} alt="Company Logo" className="h-16 object-contain" />
          </div>
        )}
        <h1 className="text-3xl font-bold mb-4 bg-gradient-to-r from-purple-800 to-indigo-600 bg-clip-text text-transparent">
          PARTNERSHIP AGREEMENT
        </h1>
        <p className="text-purple-600 font-medium">Date: {currentDate}</p>
      </div>
      
      <div className="space-y-6 bg-white rounded-2xl p-8 shadow-lg">
        <p className="text-lg text-gray-700">
          This Partnership Agreement is entered into between <strong>{companyData.hqCompanyName}</strong> 
          and various investors, effective as of {currentDate}.
        </p>
        
        <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
          <h3 className="font-semibold mb-3 text-purple-800 text-lg">PARTNERSHIP TERMS</h3>
          <p className="text-gray-700">
            This agreement establishes the terms and conditions for the partnership between 
            the headquarters and investment partners.
          </p>
        </div>

        <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-200">
          <h3 className="font-semibold mb-3 text-indigo-800 text-lg">RESPONSIBILITIES</h3>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Strategic planning and execution</li>
            <li>Financial reporting and transparency</li>
            <li>Regular partnership meetings</li>
          </ul>
        </div>

        <div className="border-t-2 border-gray-300 pt-6">
          <p className="mb-4 font-semibold">On behalf of {companyData.hqCompanyName}:</p>
          <p className="mb-2">_________________________</p>
          <p className="font-semibold">{companyData.hqCeoName}, CEO</p>
          <p className="text-gray-600">Date: {currentDate}</p>
          {companyData.ceoSignature && (
            <img src={companyData.ceoSignature} alt="Signature" className="h-12 mt-4" />
          )}
        </div>
      </div>
    </div>
  );

  const renderPrestationContract = () => (
    <div className="space-y-6 bg-gradient-to-br from-teal-50 to-cyan-100 p-8 rounded-2xl border border-teal-200">
      <div className="text-center bg-white rounded-2xl p-8 shadow-lg border border-teal-200">
        {companyData.logo && (
          <div className="flex justify-center mb-6">
            <img src={companyData.logo} alt="Company Logo" className="h-16 object-contain" />
          </div>
        )}
        <h1 className="text-3xl font-bold mb-4 bg-gradient-to-r from-teal-800 to-cyan-600 bg-clip-text text-transparent">
          SERVICE AGREEMENT
        </h1>
        <p className="text-teal-600 font-medium">Date: {currentDate}</p>
      </div>
      
      <div className="space-y-6 bg-white rounded-2xl p-8 shadow-lg">
        <p className="text-lg text-gray-700">
          This Service Agreement is entered into between <strong>{companyData.subsidiaryName}</strong> 
          and <strong>Vanguard Services</strong>, effective as of {currentDate}.
        </p>
        
        <div className="bg-teal-50 rounded-xl p-6 border border-teal-200">
          <h3 className="font-semibold mb-3 text-teal-800 text-lg">SERVICE TERMS</h3>
          <p className="text-gray-700">
            Vanguard Services will provide professional services to {companyData.subsidiaryName} 
            under the terms outlined in this agreement.
          </p>
        </div>

        <div className="bg-cyan-50 rounded-xl p-6 border border-cyan-200">
          <h3 className="font-semibold mb-3 text-cyan-800 text-lg">DELIVERABLES</h3>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Professional consulting services</li>
            <li>Regular progress reports</li>
            <li>Quality assurance and support</li>
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-8 border-t-2 border-gray-300 pt-6">
          <div>
            <p className="font-semibold text-lg mb-4">{companyData.subsidiaryName}</p>
            <p className="mb-2">_________________________</p>
            <p className="font-semibold">{companyData.generalManagerName}, General Manager</p>
            <p className="text-gray-600">Date: {currentDate}</p>
          </div>
          <div>
            <p className="font-semibold text-lg mb-4">Vanguard Services</p>
            <p className="mb-2">_________________________</p>
            <p className="font-semibold">Authorized Representative</p>
            <p className="text-gray-600">Date: {currentDate}</p>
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
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 min-h-96 max-w-5xl mx-auto" id="document-preview">
      <div className="p-6">
        {renderDocument()}
      </div>
    </div>
  );
};
