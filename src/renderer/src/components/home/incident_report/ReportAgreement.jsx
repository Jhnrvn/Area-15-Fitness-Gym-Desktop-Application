// react hooks
import { useState } from "react";
// store
import useStore from "../../../store/global";
// components
import AnimatedContent from "../../AnimatedContent/AnimatedContent";
import Spinner from "../../ui/Spinner";
import { ActionBtn } from "../../ui/Buttons";
// react icons
import { IoDocumentTextSharp } from "react-icons/io5";
import { IoWarningOutline } from "react-icons/io5";
// services
import { createIncidentReport } from "../../../services/incident-report";

const WarningText = () => {
  return (
    <div className="rounded-md border border-yellow-500 bg-yellow-50 p-5">
      <div className="flex items-center gap-2">
        <div className="flex w-15 items-center justify-center">
          <IoWarningOutline className="size-7 text-yellow-700" />
        </div>
        <div className="flex flex-col gap-1">
          <h2 className="font-medium text-yellow-700">Important Notice</h2>
          <p className="text-justify text-xs font-medium text-yellow-600">
            By submitting this incident report, you acknowledge that the
            information provided is accurate to the best of your knowledge.
          </p>
        </div>
      </div>
    </div>
  );
};

const DataProtectionNotice = () => {
  return (
    <div className="flex flex-col gap-2 rounded-md border border-gray-400 bg-gray-50 p-5 text-gray-600">
      <h3 className="text-sm text-gray-700">Data Protection Notice</h3>
      <p className="text-justify text-xs">
        Your personal information will be processed in accordance with
        applicable data protection laws. The information provided will only be
        used for incident management, safety improvement, and legal compliance
        purposes.
      </p>
    </div>
  );
};

const AgreementCheckbox = () => {
  // state and setter from incident report store (slice)
  const incidentReport = useStore((state) => state.incidentReport);
  const setIncidentReport = useStore((state) => state.setIncidentReport);

  return (
    <div className="flex gap-3 p-3 text-justify text-xs">
      <input
        type="checkbox"
        name="report_agreement"
        id="report_agreement"
        checked={incidentReport?.report_agreement || false}
        onChange={(e) => setIncidentReport(e)}
        className="size-4 accent-emerald-600"
      />
      <label htmlFor="report_agreement">
        I have read and understand the terms and conditions above.I agree to
        submit this incident report and acknowledge that the information
        provided is accurate to the best of my knowledge.
      </label>
    </div>
  );
};

const SubmitButton = () => {
  // loading state
  const [loading, setLoading] = useState(false);

  // state and setter from incident report store (slice)
  const incidentReport = useStore((state) => state.incidentReport);
  const setShowReportAgreement = useStore(
    (state) => state.setShowReportAgreement,
  );
  const setModal = useStore((state) => state.setModal);
  const resetForm = useStore((state) => state.resetForm);
  const setIncidentReportFetchTrigger = useStore(
    (state) => state.setIncidentReportFetchTrigger,
  );

  // submit incident report
  const submitIncidentReportHandler = async () => {
    try {
      setLoading(true);
      const response = await createIncidentReport(incidentReport);

      if (!response.success) {
        const error = new Error(response.message);
        throw error;
      }
      setModal(response);
      resetForm();
      setShowReportAgreement();
    } catch (error) {
      setModal({ header: "Error!", message: error.message, success: false });
    } finally {
      setLoading(false);
      setIncidentReportFetchTrigger();
    }
  };

  return (
    <div className="flex gap-5">
      <ActionBtn
        text="Back"
        onClick={() => setShowReportAgreement()}
        className="bg-red-600 text-sm text-white hover:bg-red-700"
      ></ActionBtn>
      <ActionBtn
        text={loading ? "" : "Submit"}
        onClick={() => submitIncidentReportHandler()}
        disabled={!incidentReport?.report_agreement || loading}
        className={
          !incidentReport?.report_agreement
            ? "bg-emerald-800 text-sm text-white"
            : "bg-emerald-600 text-sm text-white hover:bg-emerald-700"
        }
      >
        {loading && <Spinner className="size-7 fill-white" />}
      </ActionBtn>
    </div>
  );
};

const ReportAgreement = () => {
  return (
    <div className="fixed top-0 left-0 z-40 flex h-full w-full items-center justify-center bg-black/40 p-15">
      <div className="w-full max-w-150">
        <AnimatedContent
          distance={0}
          direction="vertical"
          reverse={true}
          duration={0.3}
          ease="power3.out"
          initialOpacity={0.1}
          animateOpacity
          scale={1.1}
          threshold={0.3}
          delay={0}
        >
          <div className="flex min-h-20 w-150 flex-col gap-5 rounded-sm bg-white p-5">
            <div className="flex items-center gap-3">
              <IoDocumentTextSharp className="size-6 text-red-600" />
              <h1 className="text-lg font-medium">
                Incident Report Submission Agreement
              </h1>
            </div>
            <WarningText />

            <div className="flex h-50 flex-col gap-3 overflow-scroll rounded-md border border-gray-300 p-3">
              <h2>Terms and Conditions</h2>
              <ol className="flex flex-col gap-3 text-xs">
                <li>
                  <strong>1. Accuracy of Information:</strong> I certify that
                  all information provided in this incident report is true,
                  accurate, and complete to the best of my knowledge and belief.
                </li>
                <li>
                  <strong>2. Confidentiality:</strong> I understand that this
                  report may contain sensitive information and will be handled
                  confidentially in accordance with Area 15 Fitness Gym's
                  privacy policies.
                </li>
                <li>
                  <strong>3. Investigation Process:</strong> I acknowledge that
                  this report may trigger an investigation process and I agree
                  to cooperate fully with any follow-up inquiries.
                </li>
                <li>
                  <strong>4. No Retaliation:</strong> I understand that Area 15
                  Fitness Gym prohibits retaliation against individuals who
                  report incidents in good faith.
                </li>
                <li>
                  <strong>5. Record Keeping:</strong> I consent to Area 15
                  Fitness Gym maintaining records of this incident report for
                  safety, legal, and operational purposes.
                </li>
                <li>
                  <strong>6. Follow-up Communication:</strong> I agree to be
                  contacted regarding this incident report if additional
                  information or clarification is needed.
                </li>
                <li>
                  <strong>7. Legal Compliance:</strong> I understand that this
                  report may be used to comply with legal requirements and may
                  be shared with relevant authorities if necessary.
                </li>
              </ol>
              <DataProtectionNotice />
            </div>
            <AgreementCheckbox />
            <SubmitButton />
          </div>
        </AnimatedContent>
      </div>
    </div>
  );
};

export default ReportAgreement;
