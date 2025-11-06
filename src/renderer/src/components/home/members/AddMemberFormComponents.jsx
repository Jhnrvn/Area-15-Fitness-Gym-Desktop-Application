import useStore from "../../../store/global";

const GenderDropdown = () => {
  const newMember = useStore((state) => state.newMember);
  const setNewMember = useStore((state) => state.setNewMember);

  return (
    <div className="flex w-full flex-col gap-1">
      <label htmlFor="gender" className="text-sm font-medium">
        Gender <span className="font-extrabold text-red-500">*</span>
      </label>
      <select
        name="gender"
        id="gender"
        value={newMember.gender}
        onChange={(e) => setNewMember(e)}
        className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
      >
        <option value="">Select gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>
      <p className="text-xs font-medium text-gray-700">
        Choose the appropriate gender option
      </p>
    </div>
  );
};

const MemberTypeDropdown = () => {
  const newMember = useStore((state) => state.newMember);
  const setNewMember = useStore((state) => state.setNewMember);

  return (
    <div className="flex w-full flex-col gap-1">
      <label htmlFor="member_type" className="text-sm font-medium">
        Member Type <span className="font-extrabold text-red-500">*</span>
      </label>
      <select
        name="member_type"
        id="member_type"
        value={newMember.member_type}
        onChange={(e) => setNewMember(e)}
        className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
      >
        <option value="">Select member type</option>
        <option value="Member">Member</option>
        <option value="Trainer">Trainer</option>
      </select>
      <p className="text-xs font-medium text-gray-700">
        Assign a member type to this user
      </p>
    </div>
  );
};

const MemberBasicInfo = () => {
  const newMember = useStore((state) => state.newMember);
  const setNewMember = useStore((state) => state.setNewMember);

  return (
    <div className="grid grid-cols-2 gap-3 p-3">
      {/* first name input */}
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="firstName" className="text-sm font-medium">
          First Name <span className="font-extrabold text-red-500">*</span>
        </label>
        <input
          type="text"
          id="firstName"
          name="firstName"
          placeholder="e.g. Juan"
          value={newMember.firstName}
          onChange={(e) => setNewMember(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs font-medium text-gray-700">
          Please provide your first name
        </p>
      </div>

      {/* last name input */}
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="lastName" className="text-sm font-medium">
          Last Name <span className="font-extrabold text-red-500">*</span>
        </label>
        <input
          type="text"
          id="lastName"
          name="lastName"
          placeholder="e.g. Dela Cruz"
          value={newMember.lastName}
          onChange={(e) => setNewMember(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs font-medium text-gray-700">
          Please provide your last name
        </p>
      </div>

      {/* age input */}
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="age" className="text-sm font-medium">
          Age <span className="font-extrabold text-red-500">*</span>
        </label>
        <input
          type="number"
          min={0}
          id="age"
          name="age"
          placeholder="e.g. 20"
          value={newMember.age}
          onChange={(e) => setNewMember(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs font-medium text-gray-700">
          Provide the member's age in years
        </p>
      </div>

      {/* email input */}
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="e.g a15fg@example.com"
          value={newMember.email}
          onChange={(e) => setNewMember(e)}
          autoComplete="email"
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs font-medium text-gray-700">
          Provide the member's email address (optional)
        </p>
      </div>
      <GenderDropdown />
      <MemberTypeDropdown />
    </div>
  );
};

const MembershipPlanDropdown = () => {
  const memberships = useStore((state) => state.memberships);
  const newMember = useStore((state) => state.newMember);
  const setNewMember = useStore((state) => state.setNewMember);

  return (
    <div className="flex w-full flex-col gap-1">
      <label htmlFor="plan" className="text-sm font-medium">
        Membership Plan <span className="font-extrabold text-red-500">*</span>
      </label>
      <select
        name="plan"
        id="plan"
        value={newMember.plan}
        onChange={(e) => setNewMember(e)}
        className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
      >
        <option value="">Select a plan</option>
        {memberships.map((plan) => {
          return (
            <option key={plan._id} value={plan._id}>
              {plan.plan_name}
            </option>
          );
        })}
      </select>
      <p className="text-xs font-medium text-gray-700">
        Select the commitment period for this membership plan
      </p>
    </div>
  );
};

const DiscountDropdown = () => {
  const newMember = useStore((state) => state.newMember);
  const setNewMember = useStore((state) => state.setNewMember);

  return (
    <div className="flex w-full flex-col gap-1">
      <label htmlFor="discount_rate" className="text-sm font-medium">
        Discount Status <span className="font-extrabold text-red-500">*</span>
      </label>
      <select
        name="discount_rate"
        id="discount_rate"
        value={newMember.discount_rate}
        onChange={(e) => setNewMember(e)}
        className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
      >
        <option value="">Select</option>
        <option value={"0"}>Not Discounted</option>
        <option value={"0.2"}>Discounted</option>
      </select>
      <p className="text-xs font-medium text-gray-700">
        Apply a discount to the membership price
      </p>
    </div>
  );
};

const MembershipDropdowns = () => {
  return (
    <div className="flex gap-3 p-3 pb-10">
      <MembershipPlanDropdown />
      <DiscountDropdown />
    </div>
  );
};

export { MemberBasicInfo, MembershipDropdowns };
