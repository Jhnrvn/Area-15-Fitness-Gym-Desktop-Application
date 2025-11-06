// store
import useStore from "../../store/global";
// components
import { ActionBtn } from "../ui/Buttons";

const TermsAndConditionsHeader = () => {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs text-gray-500"> Last Updated: [Insert Date]</p>
      <p className="text-justify text-xs">
        Welcome to [Your Gym Name] Management System (“the App”). By creating an
        account and using this application, you agree to the following Terms and
        Conditions. Please read them carefully before proceeding.
      </p>
    </div>
  );
};

const PurposeOfTheApp = () => {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-sm font-medium">1. Purpose of the App</h2>
      <p className="text-justify text-xs">
        This app is provided by [Your Gym Name] to help manage your gym
        membership, attendance, billing, and workout information. It is intended
        for registered members, trainers, and staff of the gym only.
      </p>
    </div>
  );
};

const AccountRegistration = () => {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-sm font-medium">2. Account Registration</h2>
      <ul className="list-inside list-disc space-y-1">
        <div className="flex">
          <li
            className="pl-7 text-justify text-xs"
            style={{ textIndent: "-1em" }}
          ></li>
          <p className="text-justify text-xs">
            You must provide accurate and up-to-date information during
            registration.
          </p>
        </div>
        <div className="flex">
          <li
            className="pl-7 text-justify text-xs"
            style={{ textIndent: "-1em" }}
          ></li>
          <p className="text-justify text-xs">
            You are responsible for maintaining the confidentiality of your
            account credentials.
          </p>
        </div>
        <div className="flex">
          <li
            className="pl-7 text-justify text-xs"
            style={{ textIndent: "-1em" }}
          ></li>
          <p className="text-justify text-xs">
            The gym reserves the right to suspend or terminate any account found
            providing false information or violating these terms.
          </p>
        </div>
      </ul>
    </div>
  );
};

const MembershipAndPayments = () => {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-sm font-medium">3. Membership and Payments</h2>
      <ul className="list-inside list-disc space-y-1">
        <div className="flex">
          <li
            className="pl-7 text-justify text-xs"
            style={{ textIndent: "-1em" }}
          ></li>
          <p className="text-justify text-xs">
            Membership fees, billing cycles, and payment terms are governed by
            your membership agreement with [Your Gym Name].
          </p>
        </div>
        <div className="flex">
          <li
            className="pl-7 text-justify text-xs"
            style={{ textIndent: "-1em" }}
          ></li>
          <p className="text-justify text-xs">
            Failure to pay fees on time may result in temporary suspension of
            access to the app and gym facilities.
          </p>
        </div>
        <div className="flex">
          <li
            className="pl-7 text-justify text-xs"
            style={{ textIndent: "-1em" }}
          ></li>
          <p className="text-justify text-xs">
            Refunds, freezes, or cancellations are subject to gym management
            policies.
          </p>
        </div>
      </ul>
    </div>
  );
};

const AttendanceAndBiometric = () => {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-sm font-medium">4. Attendance and Biometric Data</h2>
      <ul className="list-inside list-disc space-y-1">
        <div className="flex">
          <li
            className="pl-7 text-justify text-xs"
            style={{ textIndent: "-1em" }}
          ></li>
          <p className="text-justify text-xs">
            The gym may collect biometric data such as fingerprints for
            attendance tracking and security purposes.
          </p>
        </div>
        <div className="flex">
          <li
            className="pl-7 text-justify text-xs"
            style={{ textIndent: "-1em" }}
          ></li>
          <p className="text-justify text-xs">
            Biometric data is securely stored and used only for identification
            within the gym’s system.
          </p>
        </div>
        <div className="flex">
          <li
            className="pl-7 text-justify text-xs"
            style={{ textIndent: "-1em" }}
          ></li>
          <p className="text-justify text-xs">
            Unauthorized access or sharing of biometric data is strictly
            prohibited.
          </p>
        </div>
      </ul>
    </div>
  );
};

const UserResponsibility = () => {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-sm font-medium">5. User Responsibilities</h2>
      <ul className="list-inside list-disc space-y-1">
        <div className="flex">
          <li
            className="pl-7 text-justify text-xs"
            style={{ textIndent: "-1em" }}
          ></li>
          <p className="text-justify text-xs">
            Users must follow gym rules, equipment guidelines, and staff
            instructions at all times.
          </p>
        </div>
        <div className="flex">
          <li
            className="pl-7 text-justify text-xs"
            style={{ textIndent: "-1em" }}
          ></li>
          <p className="text-justify text-xs">
            The gym is not responsible for any injury or damage caused by misuse
            of equipment or negligence.
          </p>
        </div>
        <div className="flex">
          <li
            className="pl-7 text-justify text-xs"
            style={{ textIndent: "-1em" }}
          ></li>
          <p className="text-justify text-xs">
            Members are responsible for keeping their account details and
            personal information secure and up to date.
          </p>
        </div>
      </ul>
    </div>
  );
};

const DataPrivacy = () => {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-sm font-medium">6. Data Privacy</h2>
      <ul className="list-inside list-disc space-y-1">
        <div className="flex">
          <li
            className="pl-7 text-justify text-xs"
            style={{ textIndent: "-1em" }}
          ></li>
          <p className="text-justify text-xs">
            Personal information collected through the app is handled in
            accordance with applicable data protection laws.
          </p>
        </div>
        <div className="flex">
          <li
            className="pl-7 text-justify text-xs"
            style={{ textIndent: "-1em" }}
          ></li>
          <p className="text-justify text-xs">
            The gym does not sell or share your personal data with third parties
            without consent, except where required by law.
          </p>
        </div>
        <div className="flex">
          <li
            className="pl-7 text-justify text-xs"
            style={{ textIndent: "-1em" }}
          ></li>
          <p className="text-justify text-xs">
            Users may request access or deletion of their data by contacting gym
            management.
          </p>
        </div>
      </ul>
    </div>
  );
};

const AppUsageAndRestrictions = () => {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-sm font-medium">7. App Usage and Restrictions</h2>
      <ul className="list-inside list-disc space-y-1">
        <div className="flex">
          <li
            className="pl-7 text-justify text-xs"
            style={{ textIndent: "-1em" }}
          ></li>
          <p className="text-justify text-xs">
            The app is provided to enhance your gym experience and should not be
            used for any unlawful activities.
          </p>
        </div>
        <div className="flex">
          <li
            className="pl-7 text-justify text-xs"
            style={{ textIndent: "-1em" }}
          ></li>
          <p className="text-justify text-xs">
            Reverse engineering, tampering, or unauthorized modification of the
            app is strictly prohibited.
          </p>
        </div>
        <div className="flex">
          <li
            className="pl-7 text-justify text-xs"
            style={{ textIndent: "-1em" }}
          ></li>
          <p className="text-justify text-xs">
            The gym reserves the right to suspend access for users violating
            these terms.
          </p>
        </div>
      </ul>
    </div>
  );
};

const LimitationAndLiability = () => {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-sm font-medium">8. Limitation of Liability</h2>
      <ul className="list-inside list-disc space-y-1">
        <div className="flex">
          <li
            className="pl-7 text-justify text-xs"
            style={{ textIndent: "-1em" }}
          ></li>
          <p className="text-justify text-xs">
            The gym and its staff shall not be liable for any injury, loss, or
            damage arising from your use of the app or gym facilities.
          </p>
        </div>
        <div className="flex">
          <li
            className="pl-7 text-justify text-xs"
            style={{ textIndent: "-1em" }}
          ></li>
          <p className="text-justify text-xs">
            All services are provided on an “as is” basis without warranties of
            any kind.
          </p>
        </div>
      </ul>
    </div>
  );
};

const RegisterAgreementCheckbox = ({ setIsAgree, isAgree }) => {
  return (
    <div className="flex gap-3 p-3 text-justify text-xs">
      <input
        type="checkbox"
        name="register_agreement"
        id="register_agreement"
        checked={isAgree}
        onChange={(e) => setIsAgree(e)}
        className="size-4 cursor-pointer accent-emerald-600"
      />
      <label htmlFor="register_agreement">
        I have read and agree to the{" "}
        <span className="cursor-pointer font-medium text-emerald-600 hover:underline">
          Terms and Conditions
        </span>{" "}
        and{" "}
        <span className="cursor-pointer font-medium text-emerald-600 hover:underline">
          Privacy Policy
        </span>{" "}
        of the gym before creating my account.
      </label>
    </div>
  );
};

const TermsAndConditionsBtns = ({ isAgree }) => {
  const setShowTermsAndConditions = useStore(
    (state) => state.setShowTermsAndConditions,
  );
  const setAgreement = useStore((state) => state.setAgreement);

  return (
    <div className="flex items-center justify-end gap-3">
      <ActionBtn
        text="Cancel"
        onClick={() => setShowTermsAndConditions(false)}
        className="bg-red-500 text-sm text-white"
      />
      <ActionBtn
        text="Confirm"
        disabled={!isAgree}
        onClick={() => setAgreement(true)}
        className={`text-sm ${isAgree ? "bg-emerald-600 text-white" : "bg-emerald-800 text-gray-300"}`}
      />
    </div>
  );
};

const TermsAndConditionsContainer = () => {
  return (
    <div className="flex h-60 w-full flex-col gap-5 overflow-scroll border border-gray-400 p-3">
      <PurposeOfTheApp />
      <AccountRegistration />
      <MembershipAndPayments />
      <AttendanceAndBiometric />
      <UserResponsibility />
      <DataPrivacy />
      <AppUsageAndRestrictions />
      <LimitationAndLiability />
    </div>
  );
};

export {
  TermsAndConditionsHeader,
  TermsAndConditionsContainer,
  RegisterAgreementCheckbox,
  TermsAndConditionsBtns,
};
