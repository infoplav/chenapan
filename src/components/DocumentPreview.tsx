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
  logoPosition?: 'left' | 'center' | 'right';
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
  jurisdiction: string;
  lawsCountry: string;
  ceoName: string;
  generalManagerName: string;
  bodAttentionCity: string;
  bodAttentionCountry: string;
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

  // Debug logging to see what data is being received
  console.log('DocumentPreview received variablesData:', variablesData);
  console.log('DocumentPreview received companyData:', companyData);

  const getLogoAlignment = () => {
    switch (companyData.logoPosition) {
      case 'left': return 'justify-start';
      case 'right': return 'justify-end';
      default: return 'justify-center';
    }
  };

  const getLogoTextAlign = () => {
    switch (companyData.logoPosition) {
      case 'left': return 'text-left';
      case 'right': return 'text-right';
      default: return 'text-center';
    }
  };

  const renderNDAHeader = () => (
    <div className="mb-8">
      <div 
        className="w-full h-20 relative"
        style={{
          background: `linear-gradient(90deg, ${companyData.lawFirmColor || '#dc2626'} 0%, ${companyData.lawFirmGradientColor || '#b91c1c'} 100%)`
        }}
      >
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
    <div className="bg-white w-full max-w-none mx-auto px-12 py-6 shadow-sm border border-gray-100 overflow-auto" id="document-preview" style={{ width: '210mm', minHeight: '297mm', maxHeight: '100%' }}>
      <div className={`mb-6 flex ${getLogoAlignment()}`}>
        {companyData.logo ? (
          <div className={getLogoTextAlign()}>
            <img src={companyData.logo} alt="Company Logo" className="h-16 object-contain mb-3" />
            <h2 className="text-xl font-light text-gray-700">{documentData.customTitle || 'Extraordinary Payment Letter – Official Document'}</h2>
          </div>
        ) : (
          <div className={getLogoTextAlign()}>
            <h1 className="text-2xl font-semibold text-gray-800 mb-2">{companyData.hqCompanyName}</h1>
            <h2 className="text-xl font-light text-gray-700">{documentData.customTitle || 'Extraordinary Payment Letter – Official Document'}</h2>
          </div>
        )}
      </div>

      <div className="mb-6">
        <div className="text-center mb-4">
          <p className="text-sm text-gray-700 font-medium">{variablesData?.companyLetterhead || '[Company Letterhead]'}</p>
          <p className="text-sm text-gray-700">{companyData.hqCompanyName}</p>
          <p className="text-sm text-gray-700">{variablesData?.companyAddress || '[Company Address]'}</p>
          <p className="text-sm text-gray-700">{variablesData?.companyCityStateZip || '[City, State, Zip Code]'}</p>
          <p className="text-sm text-gray-700">{currentDate}</p>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">Subject: Authorization for Extraordinary Payment – Initial Capital Deposit</h3>
        
        <div className="mb-4">
          <p className="text-sm text-gray-700 leading-relaxed">
            <strong>To:</strong> {companyData.generalManagerName}
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            {variablesData?.managerPosition || companyData.managerPosition || '[Manager\'s Title]'} {variablesData?.subsidiaryName || companyData.subsidiaryName}
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            {variablesData?.subsidiaryAddress || '[Subsidiary Address]'}
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            {variablesData?.subsidiaryCity || '[City]'}, {variablesData?.subsidiaryCountry || '[Country]'}
          </p>
        </div>

        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          Dear {companyData.generalManagerName.split(' ')[0]},
        </p>
      </div>

      <div className="mb-6 space-y-3 text-sm text-gray-700 leading-relaxed">
        <p className="text-justify">
          In the context of the Group's ongoing strategic project to establish a new holding company in Europe, and following the necessary internal validations, we hereby authorize you to execute an extraordinary payment of USD {documentData.authorizationDetails || '[amount]'} on behalf of {companyData.hqCompanyName}.
        </p>

        <p className="text-justify">
          This payment corresponds to the initial down payment (10%) of the total capital deposit of USD 2.6 million, to be allocated to {documentData.newEntityName || '[Holding Legal Name]'}, our new entity currently undergoing final regulatory review and setup. This measure is part of the pre-approved structuring protocol, in alignment with both the Financial Market Authority (FMA) and the legal expectations of our partner representatives.
        </p>

        <p className="text-justify">
          Please note the following mandatory compliance conditions:
        </p>

        <ul className="list-disc pl-5 space-y-1">
          <li className="text-justify">The full payment documentation—including the official invoice, escrow agreement, and bank account information—will be transmitted to you separately by our legal counsel, [Attorney's Full Name, Law Office Name], for review and validation prior to execution.</li>
          <li className="text-justify">This transaction must be executed strictly through encrypted channels, in accordance with the confidentiality protocol defined in the signed Non-Disclosure Agreement (NDA).</li>
          <li className="text-justify">No further internal approvals are required for this transaction once you receive this formal authorization.</li>
        </ul>

        <p className="text-justify">
          Your discretion and strict adherence to the legal framework are essential. Please coordinate directly with [Attorney's Full Name] for all operational and compliance matters related to this transfer.
        </p>

        <p className="text-justify">
          We thank you for your collaboration and diligence.
        </p>
      </div>

      <div className="mt-8">
        <p className="text-sm text-gray-700 mb-4">
          Sincerely,
        </p>
        
        <div className="flex justify-start items-start">
          <div>
            {companyData.ceoSignature && (
              <img src={companyData.ceoSignature} alt="CEO Signature" className="h-20 object-contain mb-2" />
            )}
            <p className="text-sm text-gray-700 font-semibold">{companyData.hqCeoName}</p>
            <p className="text-xs text-gray-600">Chief Executive Officer</p>
            <p className="text-xs text-gray-600">{companyData.hqCompanyName}</p>
          </div>
        </div>
      </div>

      {documentData.customNotes && (
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-gray-800 mb-2">Additional Notes:</h3>
          <p className="text-sm text-gray-700 leading-relaxed">{documentData.customNotes}</p>
        </div>
      )}

      <div className="mt-8 text-center border-t pt-3">
        <p className="text-xs text-gray-500">
          {variablesData?.footerText || `© ${new Date().getFullYear()} ${companyData.hqCompanyName}. All rights reserved.`}
        </p>
      </div>
    </div>
  );

  const renderRefundLetter = () => (
    <div className="bg-white w-full max-w-none mx-auto px-12 py-6 shadow-sm border border-gray-100 overflow-auto" id="document-preview" style={{ width: '210mm', minHeight: '297mm', maxHeight: '100%' }}>
      <div className={`mb-6 flex ${getLogoAlignment()}`}>
        {companyData.logo && (
          <img src={companyData.logo} alt="Company Logo" className="h-14 object-contain" />
        )}
      </div>

      <div className="text-right mb-6">
        <p className="text-xs text-gray-600">[City, Country] {currentDate}</p>
      </div>

      <div className="mb-6">
        <h2 className="text-base font-semibold text-gray-800 mb-3">Subject: Confirmation of Refund Payment to {companyData.subsidiaryName}</h2>
        
        <div className="mb-4">
          <p className="text-sm text-gray-700 leading-relaxed">
            <strong>To:</strong> {companyData.generalManagerName}
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            {variablesData?.managerPosition || companyData.managerPosition || '[Manager\'s Position]'} {companyData.subsidiaryName}
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            {variablesData?.subsidiaryAddress || '[Subsidiary Address]'}
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            {variablesData?.subsidiaryCity || '[City]'}, {variablesData?.subsidiaryCountry || '[Country]'}
          </p>
        </div>

        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          Dear {companyData.generalManagerName},
        </p>
      </div>

      <div className="mb-6 space-y-3 text-sm text-gray-700 leading-relaxed">
        <p className="text-justify">
          This letter confirms our commitment to refund USD {documentData.refundAmount || '[amount]'} to {companyData.subsidiaryName} within ten (10) business days following the extraordinary payment transfer processed on behalf of {companyData.hqCompanyName}.
        </p>

        <p className="text-justify">
          {companyData.subsidiaryName} will initiate the down payment of USD {documentData.refundAmount || '[amount]'}, representing 10% of the total capital deposit required for legal establishment, subject to final approval.
        </p>

        <p className="text-justify">
          Upon completion and documentation validation, the refund will be issued to {companyData.subsidiaryName}'s designated account:
        </p>

        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Bank Name:</strong> {variablesData?.bankName || '[Bank Name]'}</li>
          <li><strong>Account Name:</strong> {variablesData?.accountName || companyData.subsidiaryName}</li>
          <li><strong>Account Number:</strong> {variablesData?.accountNumber || '[Account Number]'}</li>
          <li><strong>SWIFT/BIC Code:</strong> {variablesData?.swiftBicCode || '[SWIFT/BIC Code]'}</li>
        </ul>

        <p className="text-justify">
          All transaction steps must be completed through encrypted communication channels per the signed NDA confidentiality protocol.
        </p>
      </div>

      <div className="mt-8">
        <p className="text-sm text-gray-700 mb-4">
          Sincerely,
        </p>
        
        <div className="flex justify-start items-start">
          <div>
            {companyData.ceoSignature && (
              <img src={companyData.ceoSignature} alt="CEO Signature" className="h-20 object-contain mb-2" />
            )}
            <p className="text-sm text-gray-700 font-semibold">{companyData.hqCeoName}</p>
            <p className="text-xs text-gray-600">Chief Executive Officer</p>
            <p className="text-xs text-gray-600">{companyData.hqCompanyName}</p>
          </div>
        </div>
      </div>

      {documentData.customNotes && (
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-gray-800 mb-2">Additional Notes:</h3>
          <p className="text-sm text-gray-700 leading-relaxed">{documentData.customNotes}</p>
        </div>
      )}

      <div className="mt-8 text-center border-t pt-3">
        <p className="text-xs text-gray-500">
          {variablesData?.footerText || `© ${new Date().getFullYear()} ${companyData.hqCompanyName}. All rights reserved.`}
        </p>
      </div>
    </div>
  );

  const renderBOD = () => {
    const recipientFullName = documentData.recipientName || companyData.generalManagerName || 'Mr. Jane Doe';
    const newEntityName = documentData.newEntityName || 'New European Holding S.A.';
    const subsidiaryName = variablesData?.subsidiaryName || companyData.subsidiaryName || 'Subsidiary Ltd.';
    const subsidiaryAddress = variablesData?.subsidiaryAddress || '[Address]';
    const subsidiaryCity = variablesData?.subsidiaryCity || '[City]';
    const subsidiaryCountry = variablesData?.subsidiaryCountry || '[Country]';
    const managerPosition = variablesData?.managerPosition || companyData.managerPosition || 'Managing Director';

    return (
      <div className="bg-white w-full max-w-none mx-auto px-12 py-6 shadow-sm border border-gray-100 overflow-auto" id="document-preview" style={{ width: '210mm', minHeight: '297mm', maxHeight: '100%' }}>
        {/* Header with company logo */}
        <div className={`mb-6 flex ${getLogoAlignment()}`}>
          {companyData.logo && (
            <img src={companyData.logo} alt="Company Logo" className="h-14 object-contain" />
          )}
        </div>

        {/* Header with company info */}
        <div className="text-right mb-6">
          <p className="text-xs text-gray-600">{subsidiaryCity}, {subsidiaryCountry} {currentDate}</p>
        </div>

        {/* Address Section */}
        <div className="mb-6">
          <p className="text-sm text-gray-700 leading-relaxed">
            <strong>To the attention of:</strong> {recipientFullName}
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            {managerPosition} {subsidiaryName}
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">{subsidiaryAddress}</p>
          <p className="text-sm text-gray-700 leading-relaxed">{variablesData?.bodAttentionCity || subsidiaryCity}, {variablesData?.bodAttentionCountry || subsidiaryCountry}</p>
        </div>

        {/* Subject */}
        <div className="mb-6">
          <p className="text-sm text-gray-700 leading-relaxed">
            <strong>Subject:</strong> Confidential Proposal for Nomination- Managing Director, {newEntityName}
          </p>
        </div>

        {/* Salutation */}
        <div className="mb-4">
          <p className="text-sm text-gray-700 leading-relaxed">
            Dear {recipientFullName.split(' ')[0]} {recipientFullName.split(' ').pop()},
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
          <p className="text-justify">
            Further to confidential discussions at the highest level of the Group, we are pleased to inform you that you have been identified as the preferred candidate for nomination as Managing Director of {newEntityName}, a newly established corporate entity currently under legal and administrative structuring. This entity is intended to play a strategic role in the Group's future development, investment platform, and cross-border governance consolidation.
          </p>

          <p className="text-justify">
            This letter constitutes a confidential proposal of nomination and does not form a binding appointment or employment agreement. The proposed role shall be considered in addition to your current responsibilities at {subsidiaryName}, subject to your acceptance and the completion of all necessary internal and regulatory formalities.
          </p>

          <p className="text-justify">
            This nomination comes as a recognition of your outstanding performance at {subsidiaryName} and is made with the clear understanding that it is an additional role to your current responsibilities as {managerPosition} of {subsidiaryName}. This new responsibility will not replace or diminish your current position but is a testament to your ability to handle broader strategic initiatives for the Group.
          </p>

          <p className="text-justify">
            Upon receipt of your formal acceptance, and following the official public disclosure of the holding company's creation, the Group will convene a dedicated meeting between yourself, the Chief Executive Officer, and the undersigned Group Legal Counsel. This meeting will serve to finalize:
          </p>

          <ul className="list-disc pl-5 space-y-1">
            <li>The scope of responsibilities and authority associated with the role;</li>
            <li>Compensation structure and benefits package;</li>
            <li>Governance framework and reporting structure;</li>
            <li>Timeline for official appointment and transition;</li>
            <li>Legal and regulatory compliance requirements.</li>
          </ul>

          <p className="text-justify">
            We trust that this opportunity aligns with your professional aspirations and look forward to your positive response. Please confirm your acceptance of this confidential proposal at your earliest convenience.
          </p>
        </div>

        {/* Signature Section */}
        <div className="mt-8 pt-4">
          <div className="space-y-3">
            <p className="text-sm text-gray-700">
              Sincerely,
            </p>
            
            <div className="pt-4">
              <div className="flex justify-start items-start">
                <div>
                  {companyData.ceoSignature && (
                    <img src={companyData.ceoSignature} alt="CEO Signature" className="h-20 object-contain mb-2" />
                  )}
                  <p className="text-sm text-gray-700 font-semibold">{companyData.hqCeoName}</p>
                  <p className="text-xs text-gray-600">Chief Executive Officer</p>
                  <p className="text-xs text-gray-600">{companyData.hqCompanyName}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Notes */}
        {documentData.customNotes && (
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-800 mb-2">Additional Notes:</h3>
            <p className="text-sm text-gray-700 leading-relaxed">{documentData.customNotes}</p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 text-center border-t pt-3">
          <p className="text-xs text-gray-500">
            {variablesData?.footerText || `© ${new Date().getFullYear()} ${companyData.hqCompanyName}. All rights reserved.`}
          </p>
        </div>
      </div>
    );
  };

  const renderNDA = () => (
    <div className="bg-white w-full max-w-none mx-auto" 
         id="document-preview" 
         style={{ 
           width: '210mm',
           fontFamily: 'Arial, sans-serif'
         }}>
      
      {/* PAGE 1 */}
      <div 
        data-page="1"
        className="bg-white" 
        style={{
          width: '210mm',
          height: '297mm',
          padding: '0',
          margin: '0',
          position: 'relative',
          overflow: 'hidden',
          pageBreakAfter: 'always'
        }}
      >
        {/* Header */}
        <div 
          className="w-full h-20"
          style={{
            background: `linear-gradient(90deg, ${companyData.lawFirmColor || '#dc2626'} 0%, ${companyData.lawFirmGradientColor || '#b91c1c'} 100%)`
          }}
        >
          {companyData.lawFirmLogo && (
            <div className="absolute top-4 left-6 z-10">
              <img 
                src={companyData.lawFirmLogo} 
                alt="Law Firm Logo" 
                className="h-12 object-contain"
              />
            </div>
          )}
        </div>
        
        {/* Page 1 Content */}
        <div className="px-6 py-6" style={{ height: 'calc(297mm - 80px - 40px)' }}>
          {/* Document Title */}
          <div className="mb-6">
            <div className="border-l-4 border-red-600 pl-3">
              <h1 className="text-xl font-bold text-gray-900 mb-1 tracking-wide">NON-DISCLOSURE AGREEMENT</h1>
              <p className="text-xs text-gray-600 uppercase tracking-widest font-medium">STRICTLY CONFIDENTIAL</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="mb-6">
            <p className="text-sm text-gray-700 leading-relaxed">
              This Non-Disclosure Agreement (the "Agreement") is entered into as of {currentDate}, by and between:
            </p>
          </div>

          {/* Parties Section */}
          <div className="mb-6">
            <h4 className="text-base font-semibold text-gray-900 mb-3">1. Parties</h4>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h5 className="text-sm font-semibold text-red-600 mb-2">Disclosing Party:</h5>
                <div className="text-sm text-gray-700 space-y-0.5">
                  <p className="font-medium">{companyData.hqCompanyName}</p>
                  {variablesData?.ceoName && <p className="text-sm italic">{variablesData.ceoName}</p>}
                  <p>{variablesData?.companyAddress || ''}</p>
                  <p>{variablesData?.companyCityStateZip || ''}</p>
                  <p className="text-xs text-gray-600 mt-1">(Hereinafter referred to as the "Disclosing Party")</p>
                </div>
              </div>
              
              <div>
                <h5 className="text-sm font-semibold text-red-600 mb-2">Receiving Party:</h5>
                <div className="text-sm text-gray-700 space-y-0.5">
                  <p className="font-medium">{variablesData?.subsidiaryName || companyData.subsidiaryName}</p>
                  {variablesData?.generalManagerName && <p className="text-sm italic">{variablesData.generalManagerName}</p>}
                  <p>{variablesData?.subsidiaryAddress || ''}</p>
                  <p>{variablesData?.subsidiaryCity || ''}{variablesData?.subsidiaryCity && variablesData?.subsidiaryCountry ? ', ' : ''}{variablesData?.subsidiaryCountry || ''}</p>
                  <p className="text-xs text-gray-600 mt-1">(Hereinafter referred to as the "Receiving Party")</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sections 2-5 */}
          <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
            <div>
              <h4 className="text-base font-semibold text-gray-900 mb-2">2. Purpose</h4>
              <p className="text-justify">
                The Disclosing Party intends to disclose certain confidential and proprietary information to the Receiving Party for the sole purpose of evaluating and facilitating a strategic corporate and development project for the Group that requires strict legal, compliance, and regulatory oversight (the "Purpose").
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
                All exchanges regarding the project shall be conducted <strong>exclusively through a dedicated encrypted communication channel</strong> established by the Disclosing Party. No other form of communication (email, messaging apps, verbal, printed material) shall be used. This channel shall remain the official medium for all confidential dialogue until the Disclosing Party formally discloses the project or authorizes a change in writing.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* PAGE 2 */}
      <div 
        data-page="2"
        className="bg-white" 
        style={{
          width: '210mm',
          height: '297mm',
          padding: '0',
          margin: '0',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Page 2 Content - starts from top with padding */}
        <div className="px-6 py-6" style={{ height: 'calc(297mm - 40px)' }}>
          <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
            <div>
              <h4 className="text-base font-semibold text-gray-900 mb-2">6. Exclusions</h4>
              <p className="mb-2 text-justify">Confidential Information shall not include information that:</p>
              <ul className="list-disc pl-5 space-y-1 text-justify">
                <li>(i) Was public at the time of disclosure or becomes public through no fault of the Receiving Party;</li>
                <li>(ii) Was lawfully known to the Receiving Party prior to disclosure.</li>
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
                This Agreement shall be governed by and construed in accordance with the laws of {variablesData?.lawsCountry || ''}, and shall remain subject to oversight by {variablesData?.jurisdiction || ''} or any other competent regulatory authority. The Parties acknowledge that any breach may trigger obligations under applicable Financial Market Authority regulations. Both Parties agree to cooperate with relevant authorities in accordance with legal counsel instructions.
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

            {/* Signature Section */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-700 mb-3 font-medium">Disclosing Party:</p>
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
                        <span className="text-xs text-gray-700">CEO, {companyData.hqCompanyName}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 mb-0.5">Signature:</p>
                      <div className="border-b border-gray-300 h-12 flex items-center">
                        {companyData.ceoSignature && (
                          <img 
                            src={companyData.ceoSignature} 
                            alt="CEO Signature" 
                            className="h-10 object-contain"
                          />
                        )}
                      </div>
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
                  <p className="text-sm text-gray-700 mb-3 font-medium">Receiving Party:</p>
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
                        <span className="text-xs text-gray-700">{variablesData?.managerPosition || companyData.managerPosition || 'Managing Director'}, {variablesData?.subsidiaryName || companyData.subsidiaryName}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 mb-0.5">Signature:</p>
                      <div className="border-b border-gray-300 h-12"></div>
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
