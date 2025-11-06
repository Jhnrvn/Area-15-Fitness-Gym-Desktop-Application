// store
import useStore from "../../../store/global";
// components
import AnimatedContent from "../../AnimatedContent/AnimatedContent";
import {
  StaffPermission,
  StaffPermissionRevoked,
} from "./PermissionComponents";
import PermissionButtons from "./PermissionButtons";
// react icons
import { FaUserCog } from "react-icons/fa";

const AgreementCheckbox = () => {
  // state and setter from incident report store (slice)
  const permission = useStore((state) => state.permission);
  const setPermission = useStore((state) => state.setPermission);

  return (
    <div className="flex gap-3 p-3 text-justify text-xs">
      <input
        type="checkbox"
        name="report_agreement"
        id="report_agreement"
        checked={permission.isAgree}
        onChange={(e) => setPermission(e)}
        className="size-4 cursor-pointer accent-emerald-600"
      />
      <label htmlFor="report_agreement">
        I acknowledge that this authorization is given voluntarily and that the
        information provided is true and accurate to the best of my knowledge.
      </label>
    </div>
  );
};

const Permission = () => {
  // state from store
  const permission = useStore((state) => state.permission);

  // if permission is null return null
  if (!permission) return null;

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
            {permission.isPermitted ? (
              <div className="flex items-center gap-3">
                <FaUserCog className="size-6 text-red-600" />
                <h1 className="text-lg font-medium">Revoke Staff Access</h1>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <FaUserCog className="size-6 text-emerald-600" />
                <h1 className="text-lg font-medium">Grant Access to Staff</h1>
              </div>
            )}

            {permission.isPermitted ? (
              <StaffPermissionRevoked />
            ) : (
              <StaffPermission />
            )}

            <AgreementCheckbox />
            <PermissionButtons />
          </div>
        </AnimatedContent>
      </div>
    </div>
  );
};

export default Permission;
