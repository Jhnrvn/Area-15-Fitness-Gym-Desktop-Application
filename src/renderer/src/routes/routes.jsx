// routes.jsx
import { createBrowserRouter, createHashRouter, Navigate } from "react-router";

// layouts
import RootLayout from "../layouts/RootLayout";
import AuthLayout from "../layouts/AuthLayout";
import ProtectedLayout from "../layouts/ProtectedLayout";
import HomeLayout from "../layouts/HomeLayout";
import ErrorLayout from "../layouts/ErrorLayout";

// pages
import AuthPage from "../pages/AuthPage";

// admin routes
import ProfilePage from "../pages/ProfilePage";
import ProfileDetails from "../components/home/admin/ProfileDetails";

// dashboard routes
import DashboardPage from "../pages/DashboardPage";
import AnalyticsReport from "../components/home/dashboard/AnalyticsReport";
import SalesReport from "../components/home/dashboard/SalesReport";
// members routes
import MembersPage from "../pages/MembersPage";
import AllMembers from "../components/home/members/AllMembers";
import AddMembers from "../components/home/members/AddMembers";
import MemberAttendance from "../components/home/members/MemberAttendance";
import BiometricEnrollment from "../components/home/members/BiometricEnrollment";
import MemberMembership from "../components/home/members/MemberMembership";
import MemberDetails from "../components/home/members/MemberDetails";
import PaymentHistory from "../components/home/members/PaymentHistory";

// equipments routes
import EquipmentPage from "../pages/EquipmentPage";
import AllEquipment from "../components/home/equipment/AllEquipment";
import AddEquipment from "../components/home/equipment/AddEquipment";

// products route
import ProductPage from "../pages/ProductsPage";
import AllProducts from "../components/home/products/AllProducts";
import AddProducts from "../components/home/products/AddProducts";

// membership plan routes
import MembershipPlans from "../pages/MembershipPlans";
import AddPlans from "../components/home/membership/AddPlans";
import ViewPlans from "../components/home/membership/ViewPlans";

// incident report routes
import IncidentReportPage from "../pages/IncidentReportPage";
import CreateReport from "../components/home/incident_report/CreateReport";
import ViewReports from "../components/home/incident_report/ViewReports";

// reviews routes
import ReviewsPage from "../pages/ReviewsPage";
import AllReviews from "../components/home/reviews/AllReviews";
import ApprovedReviews from "../components/home/reviews/ApprovedReviews";

// logs
import LogsPage from "../pages/LogsPage";
import UserLogs from "../components/home/logs/UserLogs";

// staff routes
import StaffPage from "../pages/StaffPage";
import AllStaff from "../components/home/staff/AllStaff";
import BlockedStaff from "../components/home/staff/BlockedStaff";

// settings
import SettingsPage from "../pages/SettingsPage";
import GeneralSettings from "../components/home/settings/GeneralSettings";

// notifications
import NotificationPage from "../pages/NotificationPage";
import AllNotifications from "../components/home/notifications/AllNotifications";

//Detect Electron + Prod
const isElectron = window.env?.isElectron;
const isProd = import.meta.env.PROD;

const createRouter =
  isProd && isElectron ? createHashRouter : createBrowserRouter;

const router = createRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { index: true, element: <AuthPage /> },
          { path: "auth", element: <AuthPage /> },
        ],
      },
      {
        element: (
          <ProtectedLayout>
            <HomeLayout />
          </ProtectedLayout>
        ),
        children: [
          { index: true, element: <DashboardPage /> },
          {
            path: "dashboard",
            element: <DashboardPage />,
            children: [
              { index: true, element: <Navigate to="analytics-report" /> },
              { path: "analytics-report", element: <AnalyticsReport /> },
              { path: "sales-report", element: <SalesReport /> },
            ],
          },
          {
            path: "members",
            element: <MembersPage />,
            children: [
              { index: true, element: <Navigate to="all-members" /> },
              {
                path: "all-members",
                element: <AllMembers />,
                children: [
                  { index: true, element: <Navigate to="member-attendance" /> },
                  { path: "member-attendance", element: <MemberAttendance /> },
                  {
                    path: "biometric-enrollment",
                    element: <BiometricEnrollment />,
                  },
                  { path: "member-membership", element: <MemberMembership /> },
                  { path: "member-details", element: <MemberDetails /> },
                  { path: "member-payments", element: <PaymentHistory /> },
                ],
              },
              { path: "add-members", element: <AddMembers /> },
            ],
          },
          {
            path: "equipment",
            element: <EquipmentPage />,
            children: [
              { index: true, element: <Navigate to="all-equipment" /> },
              { path: "all-equipment", element: <AllEquipment /> },
              { path: "add-equipment", element: <AddEquipment /> },
            ],
          },
          {
            path: "products",
            element: <ProductPage />,
            children: [
              { index: true, element: <Navigate to="all-products" /> },
              { path: "all-products", element: <AllProducts /> },
              { path: "add-products", element: <AddProducts /> },
            ],
          },
          {
            path: "membership",
            element: <MembershipPlans />,
            children: [
              { index: true, element: <Navigate to="view-plans" /> },
              { path: "view-plans", element: <ViewPlans /> },
              { path: "add-plans", element: <AddPlans /> },
            ],
          },
          {
            path: "incident-report",
            element: <IncidentReportPage />,
            children: [
              { index: true, element: <Navigate to="view-reports" /> },
              { path: "view-reports", element: <ViewReports /> },
              { path: "create-report", element: <CreateReport /> },
            ],
          },
          {
            path: "reviews",
            element: <ReviewsPage />,
            children: [
              { index: true, element: <Navigate to="all-reviews" /> },
              { path: "all-reviews", element: <AllReviews /> },
              { path: "approved-reviews", element: <ApprovedReviews /> },
            ],
          },
          {
            path: "logs",
            element: <LogsPage />,
            children: [
              { index: true, element: <Navigate to="user-logs" /> },
              { path: "user-logs", element: <UserLogs /> },
            ],
          },
          {
            path: "staff",
            element: <StaffPage />,
            children: [
              { index: true, element: <Navigate to="all-staff" /> },
              { path: "all-staff", element: <AllStaff /> },
              { path: "blocked-staff", element: <BlockedStaff /> },
            ],
          },
          {
            path: "settings",
            element: <SettingsPage />,
            children: [
              { index: true, element: <Navigate to="general" /> },
              { path: "general", element: <GeneralSettings /> },
            ],
          },
          {
            path: "profile",
            element: <ProfilePage />,
            children: [
              { index: true, element: <Navigate to="profile-details" /> },
              { path: "profile-details", element: <ProfileDetails /> },
            ],
          },
          {
            path: "notifications",
            element: <NotificationPage />,
            children: [
              { index: true, element: <Navigate to="all-notifications" /> },
              { path: "all-notifications", element: <AllNotifications /> },
            ],
          },
        ],
      },
      { path: "error", element: <ErrorLayout /> },
    ],
  },
  { path: "*", element: <h1> test </h1> },
]);

export default router;
