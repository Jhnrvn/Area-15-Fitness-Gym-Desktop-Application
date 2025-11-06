// react icons
import { IoMdRefresh } from "react-icons/io";
import { LuRefreshCw } from "react-icons/lu";

const ActionBtn = ({
  className,
  onClick = () => {},
  onKeyDown,
  text = "add text",
  type = "button",
  children,
  disabled,
}) => {
  return (
    <button
      type={type}
      className={`flex h-10 w-full cursor-pointer items-center justify-center gap-1 rounded-sm transition-colors duration-300 ease-in-out ${className}`}
      onClick={(e) => onClick(e)}
      onKeyDown={(e) => onKeyDown(e)}
      disabled={disabled}
    >
      {children}
      {text}
    </button>
  );
};

// button used in modals
const ModalBtn = ({ text = "add text", className, onClick }) => {
  return (
    <button
      type="button"
      onClick={(e) => onClick(e)}
      className={`h-8 min-w-20 cursor-pointer rounded-md text-sm transition-colors duration-300 ease-in-out ${className}`}
    >
      {text}
    </button>
  );
};

// navigation buttons
const NavBtn = ({ className, children }) => {
  return (
    <li className={`flex items-center justify-center p-2 ${className}`}>
      {children}
    </li>
  );
};

// refresh button
const RefreshBtn = ({ className, onClick, disabled = false }) => {
  return (
    <button
      type="button"
      title="Refresh"
      disabled={disabled}
      onClick={(e) => onClick(e)}
      className={`flex size-8 cursor-pointer items-center justify-center rounded-full  transition-colors duration-300 ease-in-out ${className}`}
    >
      <LuRefreshCw className="size-5 text-emerald-600" />
    </button>
  );
};

export { ActionBtn, ModalBtn, NavBtn, RefreshBtn };
