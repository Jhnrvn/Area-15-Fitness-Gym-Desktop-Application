// react hooks
import { useState } from "react";
// store
import useStore from "../../../store/global";
// components
import Spinner from "../../ui/Spinner";
// react icons
import { FaUserShield, FaCalendarDay, FaMapMarkerAlt } from "react-icons/fa";
import { IoIosWarning } from "react-icons/io";
import { TbBarbellFilled } from "react-icons/tb";
import { MdDeleteForever } from "react-icons/md";
// helpers
import { formatDate, getDate } from "../../../utils/date_helpers";
import { severityLevel } from "./helpers/incident-report";
// services
import {
  resolvedIncidentReport,
  deleteIncidentReport,
} from "../../../services/incident-report";

const PopupViewHeader = ({ info }) => {
  const { text, color } = severityLevel(info.severity_level);

  return (
    <div className="flex flex-col gap-1">
      <h1 className="text-sm font-medium">
        Incident Report <span className="font-light">#{info._id}</span>
      </h1>
      <p className="text-xs text-gray-500">
        Submitted on: {formatDate(info.createdAt)} {getDate(info.createdAt)}
      </p>
      <div
        className={`w-fit rounded-sm px-2 py-[2px] text-xs font-medium text-white ${color}`}
      >
        {text}
      </div>
    </div>
  );
};

const InfoCards = ({
  text = "add text",
  subtext = "add subtext",
  children,
}) => {
  return (
    <div
      title={text}
      className="flex w-full items-center gap-2 rounded-sm bg-gray-100 p-3"
    >
      <div className="flex w-5 items-center justify-around"> {children}</div>
      <div className="w-30">
        <p className="truncate text-xs">{text}</p>
        <p className="text-xs text-gray-600">{subtext}</p>
      </div>
    </div>
  );
};

const InfoCardContainer = ({ info }) => {
  return (
    <div className="flex gap-3">
      <InfoCards text={info.reporter_name} subtext={info.reporter_role}>
        <FaUserShield className="size-5" />
      </InfoCards>
      <InfoCards
        text={
          formatDate(info.incident_date) + " " + getDate(info.incident_date)
        }
        subtext="IncidentDate"
      >
        <FaCalendarDay className="size-5" />
      </InfoCards>
      <InfoCards text={info.location} subtext="Location">
        <FaMapMarkerAlt className="size-5" />
      </InfoCards>
      <InfoCards text={info.incident_type} subtext="Incident Type">
        <IoIosWarning className="size-5" />
      </InfoCards>
      <InfoCards text={info.equipment_involved} subtext="Equipment Involved">
        <TbBarbellFilled className="size-5" />
      </InfoCards>
    </div>
  );
};

const MedicalAttention = ({ info }) => {
  return (
    <div className="flex items-center gap-5">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          name="medical_attention"
          id="medical_attention"
          checked={info.medical_attention}
          className="size-4 accent-emerald-600"
        />
        <label htmlFor="medical_attention" className="text-xs">
          Medical attention was provided
        </label>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          name="emergency_services"
          id="emergency_services"
          checked={info.emergency_services}
          className="size-4 accent-emerald-600"
        />
        <label htmlFor="medical_attention" className="text-xs">
          Emergency services were called
        </label>
      </div>
    </div>
  );
};

const IncidentDescription = ({ headerText = "add text", info }) => {
  return (
    <div className="flex w-full flex-col gap-1 py-2">
      <h3 className="text-xs font-medium">{headerText}</h3>
      <p className="h-40 w-full overflow-scroll bg-gray-100 p-2 text-justify text-xs">
        {info}
      </p>
    </div>
  );
};

const DescriptionContainer = ({ info }) => {
  return (
    <div className="flex gap-5 rounded-md border border-gray-400 p-5">
      <IncidentDescription
        headerText="Incident Description"
        info={info.incident_description}
      />
      <IncidentDescription
        headerText="Injury Details"
        info={info.injury_details}
      />
      <IncidentDescription headerText="Action Taken" info={info.action_taken} />
    </div>
  );
};

const PeopleInvolved = ({ info }) => {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-xs font-medium">People Involved</h3>
      <div className="flex gap-5">
        <div className="w-30">
          <p className="text-xs font-medium">{info.member_name}</p>
          <p className="text-xs text-gray-500">Member Name</p>
        </div>
        <div className="w-30">
          <p className="text-xs font-medium">{info.member_contact}</p>
          <p className="text-xs text-gray-500">Member Contact</p>
        </div>
        <div className="w-30">
          <p className="text-xs font-medium">{info.witness_name}</p>
          <p className="text-xs text-gray-500">Witness Name</p>
        </div>
        <div className="w-30">
          <p className="truncate text-xs font-medium">{info.witness_contact}</p>
          <p className="text-xs text-gray-500">Witness Contact</p>
        </div>
      </div>
    </div>
  );
};

const UnauthorizedAccess = () => {
  return (
    <div className="flex items-center rounded-sm border border-red-600 bg-red-50 px-2">
      <div>
        <h2 className="text-sm font-semibold text-red-600">
          Only admin has control
        </h2>
        <p className="text-xs text-red-600">
          Contact the admin to resolve this issue
        </p>
      </div>
    </div>
  );
};

const IncidentReportControls = ({ info }) => {
  // loading
  const [loading, setLoading] = useState(false);

  // state and action from store
  const user = useStore((state) => state.user);
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const setIncidentReportFetchTrigger = useStore(
    (state) => state.setIncidentReportFetchTrigger,
  );
  const clearIncidentReportInfo = useStore(
    (state) => state.clearIncidentReportInfo,
  );

  const deleteIncidentReportHandler = async () => {
    try {
      setLoading(true);
      const response = await deleteIncidentReport(info._id, user.role);
      if (!response.success) {
        const error = new Error(response.message);
        throw error;
      }
      setModal(response);
      clearIncidentReportInfo();
      setIncidentReportFetchTrigger();
    } catch (error) {
      setModal({ header: "Error!", message: error.message, success: false });
    } finally {
      setLoading(false);
    }
  };

  // deleting incident report prompt
  const deleteIncidentReportPrompt = () => {
    setModal({
      header: "Confirmation",
      message:
        "Are you sure you want to delete this incident report? This action cannot be undone.",
      success: false,
    });
    setModalAction(() => deleteIncidentReportHandler());
  };

  // deleting incident report handler
  const resolvedIncidentReportHandler = async () => {
    try {
      setLoading(true);
      const response = await resolvedIncidentReport(info._id, user.role);
      if (!response.success) {
        const error = new Error(response.message);
        throw error;
      }
      setModal(response);
      clearIncidentReportInfo();
      setIncidentReportFetchTrigger();
    } catch (error) {
      setModal({ header: "Error!", message: error.message, success: false });
    } finally {
      setLoading(false);
    }
  };

  // resolving incident report prompt
  const resolvedIncidentReportPrompt = () => {
    setModal({
      header: "Confirmation",
      message:
        "Are you sure you want to mark this incident report as resolved? This action cannot be undone.",
      success: false,
    });
    setModalAction(() => resolvedIncidentReportHandler());
  };

  return (
    <div className="flex w-full items-center justify-end">
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={loading}
          onClick={deleteIncidentReportPrompt}
          className="hover cursor-pointer rounded-md border border-gray-300 bg-gray-100 p-2 text-red-500 transition-colors duration-300 ease-in-out hover:border-red-400 hover:bg-red-100"
        >
          <MdDeleteForever className="size-5" />
        </button>
        <button
          type="button"
          disabled={info.status || loading}
          onClick={() => resolvedIncidentReportPrompt()}
          className={`rounded-md ${info.status ? "cursor-not-allowed bg-emerald-700" : "cursor-pointer bg-emerald-600 hover:bg-emerald-700"} p-2 text-sm text-white transition-colors duration-300 ease-in-out`}
        >
          Resolved
        </button>
      </div>
    </div>
  );
};

export {
  PopupViewHeader,
  InfoCardContainer,
  MedicalAttention,
  DescriptionContainer,
  PeopleInvolved,
  IncidentReportControls,
  UnauthorizedAccess,
};
