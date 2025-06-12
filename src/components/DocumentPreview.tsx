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
  managerPosition?: string;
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
    <div className="relative mb-8">
      {/* Top gradient bar - exact height from template */}
      <div 
        className="w-full h-20"
        style={{
          background: `linear-gradient(90deg, ${companyData.lawFirmColor || '#dc2626'} 0%, ${companyData.lawFirmGradientColor || '#b91c1c'} 100%)`
        }}
      >
        {/* Logo positioned in the header */}
        {companyData.lawFirmLogo && (
          <div className="absolute top-4 left-6">
            <img 
              src={companyData.lawFirmLogo} 
              alt="Law Firm Logo" 
              className="h-12 object-contain"
            />
          </div>
        )}
      </div>
    </div>
  );

  const renderNDAFooter = () => (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-200 flex items-center justify-center z-10 print:absolute print:bottom-0">
      <div className="text-sm text-gray-500">
        www.bakermckenzie.com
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
        <h2 className="text-2xl font-light text-gray-700">{documentData.customTitle || 'Special Authorization for Payment'}</h2>
      </div>

      <div className="mb-8">
        <p className="text-base text-gray-700 leading-relaxed">
          Date: {currentDate}
        </p>
        <p className="text-base text-gray-700 leading-relaxed mt-4">
          To Whom It May Concern,
        </p>
      </div>

      <div className="mb-8">
        <p className="text-base text-gray-700 leading-relaxed">
          I, {companyData.hqCeoName}, Chief Executive Officer of {companyData.hqCompanyName}, hereby authorize and instruct our subsidiary company, {companyData.subsidiaryName}, through its Managing Director, {companyData.generalManagerName}, to proceed with the following payment authorization:
        </p>
      </div>

      <div className="mb-8">
        <h3 className="text-base font-semibold text-gray-800 mb-4">Authorization Details:</h3>
        <div className="bg-gray-50 p-4 rounded border-l-4 border-blue-500">
          <p className="text-base text-gray-700 leading-relaxed">
            {documentData.authorizationDetails || 'This authorization covers all payments related to operational expenses, vendor payments, and strategic business transactions as approved by the board of directors and in accordance with our established financial protocols.'}
          </p>
        </div>
      </div>

      <div className="mb-8">
        <p className="text-base text-gray-700 leading-relaxed">
          This authorization is granted under the full corporate authority of {companyData.hqCompanyName} and is effective immediately upon execution of this document. All payments made under this authorization shall be properly documented and reported through our standard financial reporting procedures.
        </p>
      </div>

      <div className="mb-8">
        <p className="text-base text-gray-700 leading-relaxed">
          Should you have any questions regarding this authorization, please do not hesitate to contact our corporate headquarters directly.
        </p>
      </div>

      <div className="mt-12">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-base text-gray-700 font-semibold">{companyData.hqCeoName}</p>
            <p className="text-sm text-gray-600">Chief Executive Officer</p>
            <p className="text-sm text-gray-600">{companyData.hqCompanyName}</p>
          </div>
          {companyData.ceoSignature && (
            <img src={companyData.ceoSignature} alt="CEO Signature" className="h-12 object-contain" />
          )}
        </div>
      </div>

      {documentData.customNotes && (
        <div className="mt-10">
          <h3 className="text-base font-semibold text-gray-800 mb-2">Additional Notes:</h3>
          <p className="text-base text-gray-700 leading-relaxed">{documentData.customNotes}</p>
        </div>
      )}

      <div className="mt-12 text-center border-t pt-4">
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
        <h2 className="text-2xl font-light text-gray-700">{documentData.customTitle || 'Letter of Refund Confirmation'}</h2>
      </div>

      <div className="mb-8">
        <p className="text-base text-gray-700 leading-relaxed">
          Date: {currentDate}
        </p>
        <p className="text-base text-gray-700 leading-relaxed mt-4">
          Dear Valued Customer,
        </p>
      </div>

      <div className="mb-8">
        <p className="text-base text-gray-700 leading-relaxed">
          We are writing to formally confirm that {companyData.hqCompanyName} has processed and approved a refund request as detailed below. This letter serves as official documentation of the refund transaction and our commitment to customer satisfaction.
        </p>
      </div>

      <div className="mb-8">
        <h3 className="text-base font-semibold text-gray-800 mb-4">Refund Details:</h3>
        <div className="bg-gray-50 p-4 rounded border-l-4 border-green-500">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600 font-medium">Refund Amount:</p>
              <p className="text-lg text-gray-800 font-semibold">${documentData.refundAmount || '0.00'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 font-medium">Processing Date:</p>
              <p className="text-base text-gray-700">{currentDate}</p>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm text-gray-600 font-medium">Reason for Refund:</p>
            <p className="text-base text-gray-700 leading-relaxed">
              {documentData.refundReason || 'Customer service adjustment as per company policy and customer satisfaction guarantee.'}
            </p>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <p className="text-base text-gray-700 leading-relaxed">
          The refund amount will be processed through the original payment method within 5-7 business days. You will receive a separate notification once the funds have been successfully transferred to your account.
        </p>
      </div>

      <div className="mb-8">
        <p className="text-base text-gray-700 leading-relaxed">
          We sincerely apologize for any inconvenience that may have led to this refund request. At {companyData.hqCompanyName}, customer satisfaction is our top priority, and we are committed to continuously improving our services to better serve you in the future.
        </p>
      </div>

      <div className="mb-8">
        <p className="text-base text-gray-700 leading-relaxed">
          If you have any questions regarding this refund or need further assistance, please do not hesitate to contact our customer service team.
        </p>
      </div>

      <div className="mt-12">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-base text-gray-700 font-semibold">{companyData.generalManagerName}</p>
            <p className="text-sm text-gray-600">{variablesData?.managerPosition || companyData.managerPosition || 'Customer Service Manager'}</p>
            <p className="text-sm text-gray-600">{companyData.hqCompanyName}</p>
          </div>
          {companyData.ceoSignature && (
            <img src={companyData.ceoSignature} alt="Signature" className="h-12 object-contain" />
          )}
        </div>
      </div>

      {documentData.customNotes && (
        <div className="mt-10">
          <h3 className="text-base font-semibold text-gray-800 mb-2">Additional Notes:</h3>
          <p className="text-base text-gray-700 leading-relaxed">{documentData.customNotes}</p>
        </div>
      )}

      <div className="mt-12 text-center border-t pt-4">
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

        {/* Document Header */}
        <div className="mb-8">
          <p className="text-base text-gray-700 leading-relaxed">
            <strong>Date:</strong> {currentDate}
          </p>
          <p className="text-base text-gray-700 leading-relaxed">
            <strong>Company:</strong> {companyData.hqCompanyName}
          </p>
        </div>

        {/* Introduction */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Unanimous Written Consent of the Board of Directors</h3>
          <p className="text-base text-gray-700 leading-relaxed">
            We, the undersigned, being all the members of the Board of Directors of {companyData.hqCompanyName} (the "Company"), 
            hereby consent to the adoption of the following resolutions without a meeting, pursuant to the Company's bylaws and 
            applicable corporate law provisions:
          </p>
        </div>

        {/* Resolutions Section */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">RESOLVED:</h3>
          
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded border-l-4 border-blue-500">
              <p className="text-base text-gray-700 leading-relaxed">
                <strong>1. Board Appointment:</strong> That {recipientFullName} is hereby appointed as a member of the Board of Directors 
                of the Company, effective immediately, to serve until the next annual meeting of shareholders or until a successor 
                is duly elected and qualified.
              </p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded border-l-4 border-blue-500">
              <p className="text-base text-gray-700 leading-relaxed">
                <strong>2. Subsidiary Establishment:</strong> That the Company is hereby authorized to establish a new subsidiary 
                entity, {newEntityName}, for the purpose of expanding operations and strategic business development in the European market.
              </p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded border-l-4 border-blue-500">
              <p className="text-base text-gray-700 leading-relaxed">
                <strong>3. Authority Delegation:</strong> That the Chief Executive Officer is hereby authorized to take all 
                necessary actions to implement these resolutions, including but not limited to executing incorporation documents, 
                appointing officers, and establishing corporate banking relationships for the new subsidiary.
              </p>
            </div>
          </div>
        </div>

        {/* Effective Date */}
        <div className="mb-8">
          <p className="text-base text-gray-700 leading-relaxed">
            <strong>FURTHER RESOLVED:</strong> That these resolutions shall be effective as of the date first written above and 
            shall be inserted in the minute book of the Company as if adopted at a duly convened meeting of the Board of Directors.
          </p>
        </div>

        {/* Signature Section */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <h4 className="text-lg font-semibold text-gray-800 mb-6">Director Signatures:</h4>
          
          <div className="space-y-8">
            <div>
              <div className="flex justify-between items-center">
                <div className="flex-1">
                  <p className="text-base text-gray-700 font-semibold">{companyData.hqCeoName}</p>
                  <p className="text-sm text-gray-600">Chief Executive Officer & Director</p>
                  <div className="mt-2 border-b border-gray-300 w-64"></div>
                  <p className="text-xs text-gray-500 mt-1">Signature</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Date: {currentDate}</p>
                  {companyData.ceoSignature && (
                    <img src={companyData.ceoSignature} alt="CEO Signature" className="h-12 object-contain mt-2" />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Notes */}
        {documentData.customNotes && (
          <div className="mt-10">
            <h3 className="text-base font-semibold text-gray-800 mb-2">Additional Notes:</h3>
            <p className="text-base text-gray-700 leading-relaxed">{documentData.customNotes}</p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 text-center border-t pt-4">
          <p className="text-sm text-gray-500">
            {variablesData?.footerText || `© ${new Date().getFullYear()} ${companyData.hqCompanyName}. All rights reserved.`}
          </p>
        </div>
      </div>
    );
  };

  const renderNDA = () => (
    <div className="bg-white w-full max-w-none mx-auto shadow-sm border border-gray-100 overflow-auto" 
         id="document-preview" 
         style={{ 
           width: '210mm', 
           minHeight: '297mm',
           position: 'relative',
           paddingBottom: '60px', // Space for footer
           fontFamily: 'Arial, sans-serif'
         }}>
      
      {renderNDAHeader()}
      
      <div className="px-12 pb-16">
        {/* Document Title - matching template spacing */}
        <div className="mb-6">
          <div className="border-l-4 border-red-600 pl-3">
            <h1 className="text-xl font-bold text-gray-900 mb-1 tracking-wide">NON-DISCLOSURE AGREEMENT</h1>
            <p className="text-xs text-gray-600 uppercase tracking-widest font-medium">STRICTLY CONFIDENTIAL</p>
          </div>
        </div>

        {/* Introduction - exact font size and spacing */}
        <div className="mb-6">
          <p className="text-sm text-gray-700 leading-relaxed">
            This Non-Disclosure Agreement (the "Agreement") is entered into as of {currentDate}, by and between:
          </p>
        </div>

        {/* Parties Section - matching template layout */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <h3 className="text-sm font-semibold text-red-600 mb-2">Disclosing Party:</h3>
            <div className="text-sm text-gray-700 space-y-0.5">
              <p className="font-medium">{companyData.hqCompanyName}</p>
              <p>[Address]</p>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-red-600 mb-2">Receiving Party:</h3>
            <div className="text-sm text-gray-700 space-y-0.5">
              <p className="font-medium">{companyData.subsidiaryName}</p>
              <p>[Address]</p>
            </div>
          </div>
        </div>

        {/* Main Content Sections - exact spacing and font sizes */}
        <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-2">2. Purpose</h4>
            <p className="text-justify">
              The Disclosing Party intends to disclose certain confidential and proprietary information to the Receiving Party for the sole purpose of evaluating and facilitating a strategic corporate project involving the potential establishment of a new holding structure and related executive governance considerations (the "Purpose").
            </p>
          </div>

          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-2">3. Definition of Confidential Information</h4>
            <p className="text-justify">
              "Confidential Information" shall mean all written, oral, digital, visual, or other forms of information disclosed by the Disclosing Party to the Receiving Party that is marked or reasonably understood to be confidential, including but not limited to legal documents, strategic plans, organizational structures, business proposals, and project-specific communications.
            </p>
          </div>

          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-2">4. Confidentiality Obligations</h4>
            <p className="mb-2 text-justify">The Receiving Party agrees to:</p>
            <ul className="list-disc pl-5 space-y-1 text-justify">
              <li>Treat all Confidential Information with the same degree of care it uses for its own confidential materials;</li>
              <li>Not disclose, discuss, or confirm the existence of the project or Confidential Information with any internal or external party, including colleagues, assistants, or consultants, unless specifically authorized and bound by similar obligations;</li>
              <li>Avoid verbal conversations in unsecure settings or casual environments (e.g., face-to-face, telephone, corridor discussions);</li>
              <li>Prevent unauthorized access, reproduction, or transfer of Confidential Information by any means.</li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-2">5. Encrypted Communication Channel</h4>
            <p className="text-justify">
              All exchanges regarding the project shall be conducted exclusively through a dedicated encrypted communication channel established by the Disclosing Party. No other form of communication (email, messaging apps, verbal, printed material) shall be used. This channel shall remain the official medium for all confidential dialogue until the Disclosing Party formally discloses the project or authorizes a change in writing.
            </p>
          </div>

          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-2">6. Exclusions</h4>
            <p className="mb-2 text-justify">Confidential Information shall not include information that:</p>
            <ul className="list-disc pl-5 space-y-1 text-justify">
              <li>(i) Was public at the time of disclosure or becomes public through no fault of the Receiving Party;</li>
              <li>(ii) Was lawfully known to the Receiving Party prior to disclosure;</li>
              <li>(iii) Was independently developed without use of the Confidential Information;</li>
              <li>(iv) Is disclosed with the written consent of the Disclosing Party.</li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-2">7. Return or Destruction</h4>
            <p className="text-justify">
              Upon written request or termination of this Agreement, the Receiving Party shall return or securely destroy all documents or data containing Confidential Information and confirm such action in writing.
            </p>
          </div>

          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-2">8. Term</h4>
            <p className="text-justify">
              This Agreement shall remain in effect for thirty (30) calendar days from the Effective Date or until official written disclosure of the project by the Disclosing Party, whichever occurs first.
            </p>
          </div>

          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-2">9. No License</h4>
            <p className="text-justify">
              Nothing in this Agreement shall be construed as granting the Receiving Party any rights under the Disclosing Party's intellectual property or to act on behalf of the Disclosing Party.
            </p>
          </div>

          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-2">10. Governing Law and Regulatory Oversight</h4>
            <p className="text-justify">
              This Agreement shall be governed by the laws of the jurisdictions of both the Disclosing Party's and Receiving Party's principal places of business. The Parties acknowledge that any breach may trigger obligations under applicable Financial Market Authority regulations. Both Parties agree to cooperate with relevant authorities in accordance with legal counsel instructions.
            </p>
          </div>

          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-2">11. Miscellaneous</h4>
            <ul className="list-disc pl-5 space-y-1 text-justify">
              <li>This Agreement reflects the full understanding between the Parties and supersedes all prior communications.</li>
              <li>Any modification must be in writing and signed by both Parties.</li>
              <li>If any clause is found unenforceable, the remainder shall remain in effect.</li>
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-300">
            <h4 className="text-base font-semibold text-gray-900 mb-3">IN WITNESS WHEREOF, the Parties have executed this Agreement as of the date first written above.</h4>
          </div>
        </div>

        {/* Signature Section - compact spacing like template */}
        <div className="mt-8 pt-6 border-t border-gray-200 mb-12">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-700 mb-3 font-medium">
                Disclosing Party:
              </p>
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-gray-600 mb-0.5">Name:</p>
                  <div className="border-b border-gray-300 h-6 flex items-end">
                    <span className="text-xs text-gray-700">{companyData.hqCeoName}</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-0.5">Title:</p>
                  <div className="border-b border-gray-300 h-6 flex items-end">
                    <span className="text-xs text-gray-700">Chief Executive Officer, {companyData.hqCompanyName}</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-0.5">Signature:</p>
                  <div className="border-b border-gray-300 h-8"></div>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-0.5">Date:</p>
                  <div className="border-b border-gray-300 h-6 flex items-end">
                    <span className="text-xs text-gray-700">{currentDate}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <p className="text-sm text-gray-700 mb-3 font-medium">
                Receiving Party:
              </p>
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-gray-600 mb-0.5">Name:</p>
                  <div className="border-b border-gray-300 h-6 flex items-end">
                    <span className="text-xs text-gray-700">{companyData.generalManagerName}</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-0.5">Title:</p>
                  <div className="border-b border-gray-300 h-6 flex items-end">
                    <span className="text-xs text-gray-700">Managing Director, {companyData.subsidiaryName}</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-0.5">Signature:</p>
                  <div className="border-b border-gray-300 h-8"></div>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-0.5">Date:</p>
                  <div className="border-b border-gray-300 h-6"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Professional Footer - exact positioning and styling */}
      <div 
        className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex items-center justify-between px-6 py-2"
        style={{
          height: '40px',
          fontSize: '11px'
        }}
      >
        {/* Baker McKenzie text */}
        <div className="flex items-center">
          {companyData.lawFirmLogo ? (
            <img 
              src={companyData.lawFirmLogo} 
              alt="Baker McKenzie" 
              className="h-5 object-contain"
            />
          ) : (
            <div className="text-red-600 font-semibold">
              Baker McKenzie.
            </div>
          )}
        </div>
        
        {/* Page Number with Red Bar */}
        <div className="flex items-center">
          <span className="text-gray-600 mr-2">Page 1/1</span>
          <div 
            className="w-6 h-6"
            style={{ backgroundColor: '#dc2626' }}
          >
          </div>
        </div>
      </div>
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
