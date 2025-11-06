import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

// store slices
import authSlice from "./auth/authSlice";
import userSlice from "./user/userSlice";
import memberSlice from "./members/memberSlice";
import membershipPlanSlice from "./membership_plan/membership_plan_slice";
import equipmentSlice from "./equipment/equipmentSlice";
import productSlice from "./products/productSlice";
import incidentReportSlice from "./incident_report/incidentReportSlice";
import reviewsSlice from "./reviews/reviewsSlice";
import logSlice from "./log/logSlice";
import staffSlice from "./staff/staffSlice";
import analyticsSlice from "./analytics/analyticsSlice";
import notificationSlice from "./notification/notificationSlice";

const useStore = create(
  devtools(
    immer((...a) => ({
      ...authSlice(...a),
      ...userSlice(...a),
      ...memberSlice(...a),
      ...membershipPlanSlice(...a),
      ...analyticsSlice(...a),
      ...equipmentSlice(...a),
      ...productSlice(...a),
      ...incidentReportSlice(...a),
      ...reviewsSlice(...a),
      ...logSlice(...a),
      ...staffSlice(...a),
      ...notificationSlice(...a),
    })),
  ),
);

export default useStore;
