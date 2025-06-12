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
  subsidiaryAddress?: string;
  subsidiaryCity?: string;
  subsidiaryCountry?: string;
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

interface DocumentPreviewProps {
  documentType: string;
  companyData: CompanyData;
  documentData: any;
  variablesData?: VariablesData;
}

export const DocumentPreview = ({ documentType, companyData, documentData, variablesData }: DocumentPreviewProps) => {
  const currentDate = format(new Date(), 'MMMM dd, yyyy');

  const getDocumentTitle = (defaultTitle: string) => {
    return documentData.customTitle || defaultTitle;
  };

  const renderNDA = () => {
    return (
      <div className="bg-white text-base">
        {/* Page 1 */}
        <div className="min-h-screen flex flex-col" style={{ height: '297mm', pageBreakAfter: 'always' }}>
          {/* Header */}
          <div className="text-center pb-8">
            {companyData.lawFirmLogo && (
              <div className="flex justify-center mb-8">
                <img src={companyData.lawFirmLogo} alt="Law Firm Logo" className="h-16 object-contain" />
              </div>
            )}
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              {getDocumentTitle("NON-DISCLOSURE AGREEMENT")}
            </h1>
            <p className="text-lg text-red-600 font-semibold tracking-wider">Strictly Confidential</p>
          </div>
          
          {/* Agreement Content - Page 1 */}
          <div className="space-y-8 flex-grow">
            <p className="text-base text-gray-700 leading-relaxed">
              This Non-Disclosure Agreement (the "Agreement") is entered into as of {currentDate}, by and between:
            </p>

            {/* Parties Section */}
            <div className="space-y-6">
              <h3 className="font-semibold text-lg text-gray-900">1. Parties</h3>
              
              <div className="pl-6 space-y-6">
                <div>
                  <p className="font-medium text-base text-gray-800 mb-2">Disclosing Party:</p>
                  <p className="text-base text-gray-700 mb-1">{companyData.hqCompanyName}</p>
                  <p className="text-base text-gray-600 mb-2">{variablesData?.companyAddress || '[Address]'}</p>
                  <p className="text-sm text-gray-500">(Hereinafter referred to as the "Disclosing Party")</p>
                </div>
                
                <div className="pt-4">
                  <p className="font-medium text-base text-gray-800 mb-2">Receiving Party:</p>
                  <p className="text-base text-gray-700 mb-1">{companyData.subsidiaryName}</p>
                  <p className="text-base text-gray-600 mb-2">{variablesData?.subsidiaryAddress || companyData.subsidiaryAddress || '[Address]'}</p>
                  <p className="text-sm text-gray-500">(Hereinafter referred to as the "Receiving Party")</p>
                </div>
              </div>
            </div>

            {/* Purpose Section */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg text-gray-900">2. Purpose</h3>
              <p className="text-base text-gray-700 leading-relaxed pl-6">
                The Disclosing Party intends to disclose certain confidential and proprietary information to the Receiving Party for the sole purpose of evaluating and facilitating a strategic corporate project involving the potential establishment of a new holding structure and related executive governance considerations (the "Purpose").
              </p>
            </div>

            {/* Definition Section */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg text-gray-900">3. Definition of Confidential Information</h3>
              <p className="text-base text-gray-700 leading-relaxed pl-6">
                "Confidential Information" shall mean all written, oral, digital, visual, or other forms of information disclosed by the Disclosing Party to the Receiving Party that is marked or reasonably understood to be confidential, including but not limited to legal documents, strategic plans, organizational structures, business proposals, and project-specific communications.
              </p>
            </div>
          </div>

          {/* Sticky Footer */}
          <div className="mt-auto pt-8">
            <div className="text-center">
              <p className="text-sm text-gray-400">www.{companyData.hqCompanyName.toLowerCase().replace(/\s+/g, '')}.com</p>
            </div>
          </div>
        </div>

        {/* Pages 2-4 continue with same structure */}
        <div className="min-h-screen flex flex-col" style={{ height: '297mm', pageBreakAfter: 'always' }}>
          {/* Header */}
          <div className="text-center pb-8">
            {companyData.lawFirmLogo && (
              <div className="flex justify-center mb-8">
                <img src={companyData.lawFirmLogo} alt="Law Firm Logo" className="h-16 object-contain" />
              </div>
            )}
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              {getDocumentTitle("NON-DISCLOSURE AGREEMENT")}
            </h1>
            <p className="text-lg text-red-600 font-semibold tracking-wider">Strictly Confidential</p>
          </div>
          {/* Content for pages 2-4 */}
          <div className="space-y-8 flex-grow">
            {/* Content goes here */}
          </div>
          {/* Sticky Footer */}
          <div className="mt-auto pt-8">
            <div className="text-center">
              <p className="text-sm text-gray-400">www.{companyData.hqCompanyName.toLowerCase().replace(/\s+/g, '')}.com</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderBOD = () => (
    <div className="bg-white text-base min-h-full flex flex-col" style={{ minHeight: '297mm' }}>
      {/* Header with Logo */}
      <div className="flex justify-between items-start pb-8">
        <div className="flex items-center">
          {companyData.logo && (
            <img src={companyData.logo} alt="Company Logo" className="h-12 object-contain" />
          )}
        </div>
        <div className="text-right space-y-1">
          <h2 className="text-lg font-semibold text-gray-900">{companyData.hqCompanyName}</h2>
          <p className="text-sm text-gray-600">Group Legal Department / Office of the CEO</p>
          <p className="text-sm text-gray-600">{variablesData?.companyAddress || '[Address]'}</p>
          <p className="text-sm text-gray-600">{variablesData?.companyCityStateZip || '[City, Country]'}</p>
        </div>
      </div>

      {/* Document Content */}
      <div className="space-y-6 flex-grow">
        <div className="text-right">
          <p className="text-base text-gray-700">{currentDate}</p>
        </div>

        <div className="text-center">
          <p className="text-lg font-bold text-red-600 tracking-wider">STRICTLY CONFIDENTIAL</p>
        </div>

        <div className="space-y-2">
          <p className="text-base text-gray-900">
            <span className="font-semibold">To the attention of:</span> {documentData.recipientName || `Mr. ${companyData.generalManagerName}`}
          </p>
          <div className="pl-6 space-y-0.5 text-sm text-gray-600">
            <p>Managing Director</p>
            <p>{variablesData?.subsidiaryName || companyData.subsidiaryName}</p>
            <p>{variablesData?.subsidiaryAddress || '[Address]'}</p>
          </div>
        </div>

        <div className="pt-2">
          <p className="text-base font-semibold text-gray-900">
            <span className="text-gray-600">Subject:</span> Confidential Proposal for Nomination – Managing Director, {documentData.newEntityName || 'New European Holding S.A.'}
          </p>
        </div>

        <div className="space-y-4">
          <p className="text-base text-gray-900">Dear Mr. {documentData.recipientLastName || companyData.generalManagerName?.split(' ').pop()},</p>
          
          <p className="text-base text-gray-700 leading-relaxed">
            Further to confidential discussions at the highest level of the Group, we are pleased to inform you that you have been identified as the preferred candidate for nomination as Managing Director of {documentData.newEntityName || 'New European Holding S.A.'}, a newly established corporate entity currently under legal and administrative structuring. This entity is intended to play a strategic role in the Group's future development, investment platform, and cross-border governance consolidation.
          </p>

          <p className="text-base text-gray-700 leading-relaxed">
            This letter constitutes a confidential proposal of nomination and does not form a binding appointment or employment agreement. The proposed role shall be considered in addition to your current responsibilities at {variablesData?.subsidiaryName || companyData.subsidiaryName}, subject to your acceptance and the completion of all necessary internal and regulatory formalities.
          </p>

          <p className="text-base text-gray-700 leading-relaxed">
            This nomination comes as a recognition of your outstanding performance at {variablesData?.subsidiaryName || companyData.subsidiaryName} and is made with the clear understanding that it is an additional role to your current responsibilities as General Manager of {variablesData?.subsidiaryName || companyData.subsidiaryName}. This new responsibility will not replace or diminish your current position but is a testament to your ability to handle broader strategic initiatives for the Group.
          </p>

          <p className="text-base text-gray-700 leading-relaxed">
            Upon receipt of your formal acceptance, and following the official public disclosure of the holding company's creation, the Group will convene a dedicated meeting between yourself, the Chief Executive Officer, and the undersigned Group Legal Counsel. This meeting will serve to finalize:
          </p>

          <ul className="list-disc list-inside space-y-1 text-base text-gray-700 leading-relaxed ml-4 mt-3">
            <li>The scope of responsibilities and authority associated with the role;</li>
            <li>Terms of engagement including compensation, performance incentives, and indemnity;</li>
            <li>Reporting lines, governance coordination, and compliance obligations.</li>
          </ul>

          <p className="text-base text-gray-700 leading-relaxed mt-4">
            All related exchanges will be strictly governed by the terms of the Non-Disclosure Agreement already in force, and conducted via the encrypted communication channel designated for this project.
          </p>

          <p className="text-base text-gray-700 leading-relaxed">
            You are reminded that this letter and its contents are strictly confidential and must not be disclosed to any third party, internal or external, without prior written consent from the Group.
          </p>

          <p className="text-base text-gray-700 leading-relaxed">
            We thank you for your continued dedication and discretion, and hereby request your written confirmation of acceptance of this nomination. Your formal acceptance will initiate the post-disclosure transition and confirm your full engagement in this strategic assignment.
          </p>

          <p className="text-base text-gray-700 mt-6">Yours sincerely,</p>

          {documentData.customNotes && (
            <div className="pt-4">
              <h3 className="font-medium text-base mb-3">ADDITIONAL NOTES</h3>
              <p className="text-base text-gray-600 leading-relaxed whitespace-pre-line">
                {documentData.customNotes}
              </p>
            </div>
          )}
        </div>

        {/* Signature Section */}
        <div className="pt-6">
          <div className="mb-4 pb-6 min-h-[50px] flex items-end">
            {companyData.ceoSignature && (
              <img src={companyData.ceoSignature} alt="CEO Signature" className="h-10" />
            )}
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-base text-gray-900">{companyData.hqCeoName}</p>
            <p className="text-base text-gray-600">Chief Executive Officer</p>
            <p className="text-base text-gray-600">{companyData.hqCompanyName}</p>
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="mt-auto pt-8">
        <div className="text-center">
          <p className="text-sm text-gray-400">www.{companyData.hqCompanyName.toLowerCase().replace(/\s+/g, '')}.com</p>
        </div>
      </div>
    </div>
  );

  const renderPaymentAuth = () => (
    <div className="bg-white text-base min-h-full flex flex-col" style={{ minHeight: '297mm' }}>
      {/* Header with Logo */}
      <div className="flex justify-between items-start pb-8">
        <div className="flex items-center">
          {companyData.logo && (
            <img src={companyData.logo} alt="Company Logo" className="h-12 object-contain" />
          )}
        </div>
        <div className="text-right space-y-1">
          <h2 className="text-lg font-semibold text-gray-900">{companyData.hqCompanyName}</h2>
          <p className="text-sm text-gray-600">{variablesData?.companyAddress || '[Company Address]'}</p>
          <p className="text-sm text-gray-600">{variablesData?.companyCityStateZip || '[City, State, Zip Code]'}</p>
        </div>
      </div>

      {/* Document Content */}
      <div className="space-y-4 flex-grow">
        <div className="text-right">
          <p className="text-base text-gray-700">{currentDate}</p>
        </div>

        <div className="text-center py-4">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {getDocumentTitle("Extraordinary Payment Letter – Official Document")}
          </h1>
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-base font-semibold text-gray-900">
              <span className="text-gray-600">Subject:</span> Authorization for Extraordinary Payment – Initial Capital Deposit
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-base text-gray-900">
              <span className="font-semibold">To:</span> {documentData.recipientName || companyData.generalManagerName}
            </p>
            <div className="pl-6 space-y-0.5 text-sm text-gray-600">
              <p>{variablesData?.managerPosition || companyData.managerPosition || '[Manager\'s Title]'}</p>
              <p>{variablesData?.subsidiaryName || companyData.subsidiaryName}</p>
              <p>{variablesData?.subsidiaryAddress || companyData.subsidiaryAddress || '[Subsidiary Address]'}</p>
              <p>{variablesData?.subsidiaryCity || `${companyData.subsidiaryCity || '[City]'}, ${companyData.subsidiaryCountry || '[Country]'}`}</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-base text-gray-900">Dear {companyData.generalManagerName?.split(' ')[0] || '[Manager\'s Name]'},</p>
          
          <p className="text-base text-gray-700 leading-relaxed">
            In the context of the Group's ongoing strategic project to establish a new holding company in Europe, and following the necessary internal validations, we hereby authorize you to execute an extraordinary payment of USD {documentData.paymentAmount || '[amount]'} on behalf of {companyData.hqCompanyName}.
          </p>

          <p className="text-base text-gray-700 leading-relaxed">
            This payment corresponds to the initial down payment (10%) of the total capital deposit of USD 2.6 million, to be allocated to {documentData.holdingLegalName || '[Holding Legal Name]'}, our new entity currently undergoing final regulatory review and setup. This measure is part of the pre-approved structuring protocol, in alignment with both the Financial Market Authority (FMA) and the legal expectations of our partner representatives.
          </p>

          <p className="text-base text-gray-700 leading-relaxed font-medium">
            Please note the following mandatory compliance conditions:
          </p>

          <ul className="list-disc list-inside space-y-2 text-base text-gray-700 leading-relaxed ml-4">
            <li>The full payment documentation—including the official invoice, escrow agreement, and bank account information—will be transmitted to you separately by our legal counsel, {documentData.attorneyName || '[Attorney\'s Full Name]'}, {documentData.lawOfficeName || '[Law Office Name]'}, for review and validation prior to execution.</li>
            <li>This transaction must be executed strictly through encrypted channels, in accordance with the confidentiality protocol defined in the signed Non-Disclosure Agreement (NDA).</li>
            <li>No further internal approvals are required for this transaction once you receive this formal authorization.</li>
          </ul>

          <p className="text-base text-gray-700 leading-relaxed">
            Your discretion and strict adherence to the legal framework are essential. Please coordinate directly with {documentData.attorneyName || '[Attorney\'s Full Name]'} for all operational and compliance matters related to this transfer.
          </p>

          <p className="text-base text-gray-700 leading-relaxed">
            We thank you for your collaboration and diligence.
          </p>

          {documentData.customNotes && (
            <div className="pt-4">
              <h3 className="font-medium text-base mb-3">ADDITIONAL NOTES</h3>
              <p className="text-base text-gray-600 leading-relaxed whitespace-pre-line">
                {documentData.customNotes}
              </p>
            </div>
          )}

          <p className="text-base text-gray-700 mt-6">Sincerely,</p>
        </div>

        {/* Signature Section */}
        <div className="pt-6">
          <div className="mb-4 pb-6 min-h-[50px] flex items-end">
            {companyData.ceoSignature && (
              <img src={companyData.ceoSignature} alt="CEO Signature" className="h-10" />
            )}
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-base text-gray-900">{companyData.hqCeoName}</p>
            <p className="text-base text-gray-600">Chief Executive Officer</p>
            <p className="text-base text-gray-600">{companyData.hqCompanyName}</p>
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="mt-auto pt-8">
        <div className="text-center">
          <p className="text-sm text-gray-400">www.{companyData.hqCompanyName.toLowerCase().replace(/\s+/g, '')}.com</p>
        </div>
      </div>
    </div>
  );

  const renderRefundLetter = () => (
    <div className="bg-white text-base min-h-full flex flex-col" style={{ minHeight: '297mm' }}>
      {/* Header with Logo */}
      <div className="flex justify-between items-start pb-8">
        <div className="flex items-center">
          {companyData.logo && (
            <img src={companyData.logo} alt="Company Logo" className="h-12 object-contain" />
          )}
        </div>
        <div className="text-right space-y-1">
          <h2 className="text-lg font-semibold text-gray-900">{companyData.hqCompanyName}</h2>
          <p className="text-sm text-gray-600">{variablesData?.companyAddress || '[Company Address]'}</p>
          <p className="text-sm text-gray-600">{variablesData?.companyCityStateZip || '[City, State, Zip Code]'}</p>
        </div>
      </div>

      {/* Document Content */}
      <div className="space-y-3 flex-grow">
        <div className="text-right">
          <p className="text-base text-gray-700">{currentDate}</p>
        </div>

        <div>
          <p className="text-base font-semibold text-gray-900">
            <span className="text-gray-600">Subject:</span> Confirmation of Refund Payment to {variablesData?.subsidiaryName || companyData.subsidiaryName}
          </p>
        </div>

        <div className="space-y-1">
          <p className="text-base text-gray-900">
            <span className="text-gray-600">To:</span> {companyData.generalManagerName}
          </p>
          <div className="pl-6 space-y-0.5 text-sm text-gray-600">
            <p>{variablesData?.managerPosition || companyData.managerPosition || '[Manager\'s Position]'}</p>
            <p>{variablesData?.subsidiaryName || companyData.subsidiaryName}</p>
            <p>{variablesData?.subsidiaryAddress || companyData.subsidiaryAddress || '[Subsidiary Address]'}</p>
            <p>{variablesData?.subsidiaryCity || `${companyData.subsidiaryCity || '[City]'}, ${companyData.subsidiaryCountry || '[Country]'}`}</p>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-base text-gray-900">Dear {companyData.generalManagerName},</p>
          
          <p className="text-base text-gray-700 leading-relaxed">
            This letter confirms our commitment to refund USD {documentData.refundAmount || '[amount]'} to {variablesData?.subsidiaryName || companyData.subsidiaryName} within ten (10) business days following the extraordinary payment transfer processed on behalf of {companyData.hqCompanyName}.
          </p>

          <p className="text-base text-gray-700 leading-relaxed">
            {variablesData?.subsidiaryName || companyData.subsidiaryName} will initiate the down payment of USD {documentData.refundAmount || '[amount]'}, representing 10% of the total capital deposit required for legal establishment, subject to final approval.
          </p>

          <p className="text-base text-gray-700 leading-relaxed">
            Upon completion and documentation validation, the refund will be issued to {variablesData?.subsidiaryName || companyData.subsidiaryName}'s designated account:
          </p>

          <div className="pl-4 space-y-1 text-sm text-gray-700 bg-gray-50 p-3 rounded">
            <p>• Bank Name: {variablesData?.bankName || '[Bank Name]'}</p>
            <p>• Account Name: {variablesData?.accountName || companyData.subsidiaryName}</p>
            <p>• Account Number: {variablesData?.accountNumber || '[Account Number]'}</p>
            <p>• SWIFT/BIC Code: {variablesData?.swiftBicCode || '[SWIFT/BIC Code]'}</p>
          </div>

          <p className="text-base text-gray-700 leading-relaxed">
            All transaction steps must be completed through encrypted communication channels per the signed NDA confidentiality protocol.
          </p>

          {documentData.refundReason && (
            <div className="pt-2">
              <p className="text-base text-gray-700 leading-relaxed">
                <strong>Additional Details:</strong>
              </p>
              <p className="text-base text-gray-700 leading-relaxed whitespace-pre-line">
                {documentData.refundReason}
              </p>
            </div>
          )}

          {documentData.customNotes && (
            <div className="pt-2">
              <p className="text-base text-gray-700 leading-relaxed whitespace-pre-line">
                {documentData.customNotes}
              </p>
            </div>
          )}

          <p className="text-base text-gray-700 mt-4">Sincerely,</p>
        </div>

        {/* Signature Section */}
        <div className="pt-4">
          <div className="mb-3 pb-4 min-h-[50px] flex items-end">
            {companyData.ceoSignature && (
              <img src={companyData.ceoSignature} alt="Signature" className="h-10" />
            )}
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-base text-gray-900">{companyData.hqCeoName}, CEO</p>
            <p className="text-base text-gray-600">{companyData.hqCompanyName}</p>
            <p className="text-base text-gray-500">Date: {currentDate}</p>
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="mt-auto pt-8">
        <div className="text-center">
          <p className="text-sm text-gray-400">www.{companyData.hqCompanyName.toLowerCase().replace(/\s+/g, '')}.com</p>
        </div>
      </div>
    </div>
  );

  const renderPartnerContract = () => (
    <div className="bg-white text-base min-h-full flex flex-col" style={{ minHeight: '297mm' }}>
      {/* Header with Logo */}
      <div className="text-center pb-8">
        {companyData.logo && (
          <div className="flex justify-center mb-4">
            <img src={companyData.logo} alt="Company Logo" className="h-12 object-contain" />
          </div>
        )}
        <h1 className="text-2xl font-medium text-gray-900 mb-3">
          {getDocumentTitle("PARTNERSHIP AGREEMENT")}
        </h1>
        <p className="text-base text-gray-500">{currentDate}</p>
      </div>
      
      <div className="space-y-5 flex-grow">
        <p className="text-base text-gray-600">
          This Partnership Agreement is entered into between <strong>{companyData.hqCompanyName}</strong> 
          and various investors, effective as of {currentDate}.
        </p>
        
        <div className="p-4 border border-gray-100 rounded">
          <h3 className="font-medium text-base mb-3">PARTNERSHIP TERMS</h3>
          <p className="text-base text-gray-600 leading-relaxed">
            This agreement establishes the terms and conditions for the partnership between 
            the headquarters and investment partners.
          </p>
        </div>

        {documentData.customNotes && (
          <div className="pt-4">
            <h3 className="font-medium text-base mb-3">ADDITIONAL TERMS</h3>
            <p className="text-base text-gray-600 leading-relaxed whitespace-pre-line">
              {documentData.customNotes}
            </p>
          </div>
        )}

        <div className="pt-5">
          <div className="mb-3 pb-5 min-h-[44px] flex items-end">
            {companyData.ceoSignature && (
              <img src={companyData.ceoSignature} alt="Signature" className="h-10" />
            )}
          </div>
          <p className="font-medium text-base">{companyData.hqCeoName}, CEO</p>
          <p className="text-base text-gray-500">Date: {currentDate}</p>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="mt-auto pt-8">
        <div className="text-center">
          <p className="text-sm text-gray-400">www.{companyData.hqCompanyName.toLowerCase().replace(/\s+/g, '')}.com</p>
        </div>
      </div>
    </div>
  );

  const renderPrestationContract = () => (
    <div className="bg-white text-base min-h-full flex flex-col" style={{ minHeight: '297mm' }}>
      {/* Header with Logo */}
      <div className="text-center pb-8">
        {companyData.logo && (
          <div className="flex justify-center mb-4">
            <img src={companyData.logo} alt="Company Logo" className="h-12 object-contain" />
          </div>
        )}
        <h1 className="text-2xl font-medium text-gray-900 mb-3">
          {getDocumentTitle("SERVICE AGREEMENT")}
        </h1>
        <p className="text-base text-gray-500">{currentDate}</p>
      </div>
      
      <div className="space-y-5 flex-grow">
        <p className="text-base text-gray-600">
          This Service Agreement is entered into between <strong>{companyData.subsidiaryName}</strong> 
          and <strong>Vanguard Services</strong>, effective as of {currentDate}.
        </p>
        
        <div className="p-4 border border-gray-100 rounded">
          <h3 className="font-medium text-base mb-3">SERVICE TERMS</h3>
          <p className="text-base text-gray-600 leading-relaxed">
            Vanguard Services will provide professional services to {companyData.subsidiaryName} 
            under the terms outlined in this agreement.
          </p>
        </div>

        {documentData.customNotes && (
          <div className="pt-4">
            <h3 className="font-medium text-base mb-3">ADDITIONAL TERMS</h3>
            <p className="text-base text-gray-600 leading-relaxed whitespace-pre-line">
              {documentData.customNotes}
            </p>
          </div>
        )}

        <div className="pt-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="font-medium text-base mb-3">{companyData.subsidiaryName}</p>
              <div className="mb-3 pb-5 min-h-[44px]"></div>
              <p className="font-medium text-base">{companyData.generalManagerName}, General Manager</p>
              <p className="text-base text-gray-500">Date: {currentDate}</p>
            </div>
            <div>
              <p className="font-medium text-base mb-3">Vanguard Services</p>
              <div className="mb-3 pb-5 min-h-[44px]"></div>
              <p className="font-medium text-base">Authorized Representative</p>
              <p className="text-base text-gray-500">Date: {currentDate}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="mt-auto pt-8">
        <div className="text-center">
          <p className="text-sm text-gray-400">www.{companyData.hqCompanyName.toLowerCase().replace(/\s+/g, '')}.com</p>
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
    <div className="bg-white w-full max-w-none mx-auto px-12 py-8 shadow-sm border border-gray-100 overflow-auto" id="document-preview" style={{ width: '210mm', minHeight: '297mm', maxHeight: 'none' }}>
      {renderDocument()}
    </div>
  );
};

export default DocumentPreview;
