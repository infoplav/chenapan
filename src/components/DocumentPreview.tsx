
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
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold" style={{ color: companyData.brandColor }}>
          NON-DISCLOSURE AGREEMENT
        </h1>
        <p className="text-sm text-muted-foreground mt-2">Date: {currentDate}</p>
      </div>
      
      <div className="space-y-4 text-sm leading-relaxed">
        <p>
          This Non-Disclosure Agreement ("Agreement") is entered into on {currentDate} between 
          <strong> {companyData.hqCompanyName}</strong>, represented by <strong>{companyData.hqCeoName}</strong>, CEO, 
          and <strong>{companyData.subsidiaryName}</strong>, represented by <strong>{companyData.generalManagerName}</strong>, General Manager.
        </p>
        
        <div>
          <h3 className="font-semibold mb-2">1. CONFIDENTIAL INFORMATION</h3>
          <p>
            For purposes of this Agreement, "Confidential Information" shall include all information or material 
            that has or could have commercial value or other utility in the business in which the disclosing party 
            is engaged.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-2">2. NON-DISCLOSURE</h3>
          <p>
            The receiving party agrees not to disclose, publish, or otherwise reveal any Confidential Information 
            to any third party without the prior written consent of the disclosing party.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-2">3. TERM</h3>
          <p>
            This Agreement shall remain in effect for a period of five (5) years from the date of execution.
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-8">
        <div>
          <p className="font-semibold">{companyData.hqCompanyName}</p>
          <br />
          <p>_________________________</p>
          <p>{companyData.hqCeoName}, CEO</p>
          <p>Date: {currentDate}</p>
          {companyData.ceoSignature && (
            <img src={companyData.ceoSignature} alt="Signature" className="h-12 mt-2" />
          )}
        </div>
        <div>
          <p className="font-semibold">{companyData.subsidiaryName}</p>
          <br />
          <p>_________________________</p>
          <p>{companyData.generalManagerName}, General Manager</p>
          <p>Date: {currentDate}</p>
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
    <div className="bg-white p-8 rounded-lg shadow-sm border min-h-96" id="document-preview">
      {companyData.logo && (
        <div className="flex justify-center mb-6">
          <img src={companyData.logo} alt="Company Logo" className="h-16 object-contain" />
        </div>
      )}
      {renderDocument()}
    </div>
  );
};
