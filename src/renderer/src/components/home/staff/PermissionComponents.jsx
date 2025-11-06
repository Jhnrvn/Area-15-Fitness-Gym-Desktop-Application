const StaffPermission = () => {
  return (
    <div className="p-3">
      <div>
        <h1 className="text-sm font-medium">Staff Permissions</h1>
      </div>
      <ol className="flex flex-col gap-3 p-3 text-xs">
        <li>
          <strong>1. Member Management:</strong> Add, edit, deactivate members
        </li>
        <li>
          <strong>2. Payments & Billing:</strong> record payments, issue
          receipts, apply discounts/refunds
        </li>
        <li>
          <strong>3. Scheduling & Attendance:</strong> manage class schedules,
          book sessions, track attendance
        </li>
        <li>
          <strong>4. Equipment & Facilities:</strong> log equipment, update
          status, schedule maintenance
        </li>
        <li>
          <strong>5. Reports:</strong> view attendance, payments, and
          performance reports
        </li>
        <li>
          <strong>6. Staff Management:</strong> add/edit staff, assign roles,
          track staff attendance
        </li>
        <li>
          <strong>7. Communication:</strong> send announcements and member
          notifications
        </li>
      </ol>
    </div>
  );
};

const StaffPermissionRevoked = () => {
  return (
    <div className="p-3">
      <div>
        <h1 className="text-sm font-medium">Revoked Permissions</h1>
      </div>
      <ol className="flex flex-col gap-3 p-3 text-xs">
        <li>
          <strong>1. Member Management:</strong> Cannot add, edit, or deactivate
          members
        </li>
        <li>
          <strong>2. Payments & Billing:</strong> Cannot record payments, issue
          receipts, or apply discounts/refunds
        </li>
        <li>
          <strong>3. Scheduling & Attendance:</strong> Cannot manage class
          schedules, book sessions, or track attendance
        </li>
        <li>
          <strong>4. Equipment & Facilities:</strong> Cannot log equipment,
          update status, or schedule maintenance
        </li>
        <li>
          <strong>5. Reports:</strong> Cannot view attendance, payments, or
          performance reports
        </li>
        <li>
          <strong>6. Staff Management:</strong> Cannot add/edit staff, assign
          roles, or track staff attendance
        </li>
        <li>
          <strong>7. Communication:</strong> Cannot send announcements or member
          notifications
        </li>
      </ol>
    </div>
  );
};

export { StaffPermission, StaffPermissionRevoked };
