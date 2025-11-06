// react router
import { Outlet } from "react-router";
// custom hooks
import useGetMembers from "../hooks/useGetMembers";
import useGetAnalytics from "../hooks/useGetAnalytics";
import useGetTodaysAttendance from "../hooks/useGetTodayAttendance";
import useGetMembership from "../hooks/useGetMembership";
import useGetAllEquipment from "../hooks/useGetAllEquipment";
import useGetAllProducts from "../hooks/useGetAllProduct";
import useGetOptions from "../hooks/useGetOptions";
import useGetAllOrders from "../hooks/useGetAllOrders";
import useIncidentReport from "../hooks/useIncidentReport";
import useGetAllReviews from "../hooks/useGetAllReviews";
import useGetAllLogs from "../hooks/useGetAllLogs";
import useGetStaff from "../hooks/useGetStaff";
import useGetBlockedStaff from "../hooks/useGetBlockedStaff";
import useGetAllNotification from "../hooks/useGetAllNotification";
//store
import useStore from "../store/global";
// components
import UpdateProfileImage from "../components/home/admin/UpdateProfileImage";
import EditMembershipPlan from "../components/home/membership/EditMembershipPlan";
import Backdrop from "../components/ui/Backdrop";
import Header from "../components/home/header/Header";
import SideBar from "../components/home/SideBar";
import { Modal, ConfirmationModal } from "../components/ui/Modals";
import MembershipPlanArchive from "../components/home/membership/MembershipPlanArchive";
import PaymentConfirmation from "../components/ui/PaymentConfirmation";
import ViewEquipment from "../components/home/equipment/ViewEquipment";
import ProductDetails from "../components/home/products/ProductDetails";
import SellProduct from "../components/home/products/SellProduct";
import ConfirmTransaction from "../components/home/products/ConfirmTransaction";
import PendingOrdersPanel from "../components/home/products/PendingOrdersPanel";
import ProofOfPaymentPanel from "../components/ui/ProofOfPaymentPanel";
import ReportAgreement from "../components/home/incident_report/ReportAgreement";
import PopupIncidentReportView from "../components/home/incident_report/PopupIncidentReportView";
import ViewReviewDetails from "../components/home/reviews/ViewReviewDetails";
import Permission from "../components/home/staff/Permission";
import ViewNotification from "../components/home/notifications/ViewNotification";

const HomeLayout = () => {
  const modal = useStore((state) => state.modal);
  const confirmModal = useStore((state) => state.confirmModal);
  const user = useStore((state) => state.user);
  const showBackdrop = useStore((state) => state.showBackdrop);
  const adminProfile = useStore((state) => state.adminProfile);

  // members related hooks
  const setMembersList = useStore((state) => state.setMembersList);
  const memberListPage = useStore((state) => state.memberListPage);
  const searchMember = useStore((state) => state.searchMember);
  const fetchMembersTrigger = useStore((state) => state.fetchMembersTrigger);
  const setLoadingMembers = useStore((state) => state.setLoadingMembers);
  const refreshMembers = useStore((state) => state.refreshMembers);
  const setTodaysAttendance = useStore((state) => state.setTodaysAttendance);
  const attendanceDate = useStore((state) => state.attendanceDate);
  const attendanceStatus = useStore((state) => state.attendanceStatus);

  // fetch members
  useGetMembers({
    email: user?.email,
    fetchMembersTrigger,
    setMembersList,
    memberListPage,
    searchMember,
    attendanceStatus,
    setLoadingMembers,
    refreshMembers,
  });
  useGetTodaysAttendance({
    email: user?.email,
    fetchMembersTrigger,
    setTodaysAttendance,
    attendanceDate,
  });

  // membership related hooks
  const setMemberships = useStore((state) => state.setMemberships);
  const showPaymentConfirmationModal = useStore(
    (state) => state.showPaymentConfirmationModal,
  );
  const membershipsFetchTrigger = useStore(
    (state) => state.membershipsFetchTrigger,
  );
  const setActivePlans = useStore((state) => state.setActivePlans);
  const setMembershipTrends = useStore((state) => state.setMembershipTrends);
  const setMonthlyRevenue = useStore((state) => state.setMonthlyRevenue);
  const selectedYear = useStore((state) => state.selectedYear);
  const showArchivedPlans = useStore((state) => state.showArchivedPlans);
  const setArchivedMemberships = useStore(
    (state) => state.setArchivedMemberships,
  );
  const showEditPlan = useStore((state) => state.showEditPlan);

  // fetch membership plans
  useGetMembership({
    email: user?.email,
    membershipsFetchTrigger,
    setMemberships,
    setArchivedMemberships,
  });

  // equipment related hooks
  const setEquipmentList = useStore((state) => state.setEquipmentList);
  const equipmentInfo = useStore((state) => state.equipmentInfo);
  const equipmentFetchTrigger = useStore(
    (state) => state.equipmentFetchTrigger,
  );
  const searchEquipment = useStore((state) => state.searchEquipment);

  useGetAllEquipment({
    email: user?.email,
    equipmentFetchTrigger,
    setEquipmentList,
    searchEquipment,
  });

  // product related hooks
  const setProductsList = useStore((state) => state.setProductsList);
  const productDetails = useStore((state) => state.productDetails);
  const setBuyerOptions = useStore((state) => state.setBuyerOptions);
  const sellProduct = useStore((state) => state.sellProduct);
  const transactionDetails = useStore((state) => state.transactionDetails);
  const productFetchTrigger = useStore((state) => state.productFetchTrigger);
  const pendingOrdersPanel = useStore((state) => state.pendingOrdersPanel);
  const setOrders = useStore((state) => state.setOrders);
  const viewProof = useStore((state) => state.viewProof);
  const searchProduct = useStore((state) => state.searchProduct);

  useGetAllProducts({
    email: user?.email,
    productFetchTrigger,
    setProductsList,
    searchProduct,
  });
  useGetOptions({ email: user?.email, setBuyerOptions, fetchMembersTrigger });
  useGetAllOrders({
    email: user?.email,
    productFetchTrigger,
    setOrders,
  });

  // incident report related hooks
  const setIncidentReportLists = useStore(
    (state) => state.setIncidentReportLists,
  );
  const incidentListsPage = useStore((state) => state.incidentListsPage);
  const searchIncidentLists = useStore((state) => state.searchIncidentLists);
  const showReportAgreement = useStore((state) => state.showReportAgreement);
  const incidentReportInfo = useStore((state) => state.incidentReportInfo);
  const incidentReportFetchTrigger = useStore(
    (state) => state.incidentReportFetchTrigger,
  );

  // fetch incident reports
  useIncidentReport({
    email: user?.email,
    incidentReportFetchTrigger,
    setIncidentReportLists,
    incidentListsPage,
    searchIncidentLists,
  });

  // reviews related hooks
  const setReviews = useStore((state) => state.setReviews);
  const viewReview = useStore((state) => state.viewReview);
  const reviewsFetchTrigger = useStore((state) => state.reviewsFetchTrigger);

  // fetch reviews
  useGetAllReviews({ email: user?.email, reviewsFetchTrigger, setReviews });

  // logs related hooks
  const setAuditLogs = useStore((state) => state.setAuditLogs);
  const logsFilter = useStore((state) => state.logsFilter);
  const logsFetchTrigger = useStore((state) => state.logsFetchTrigger);

  // fetch logs
  useGetAllLogs({
    email: user?.email,
    setAuditLogs,
    logsFetchTrigger,
    date: logsFilter.date,
    user: logsFilter.user,
  });

  // staff related hooks
  const setStaffList = useStore((state) => state.setStaffList);
  const permission = useStore((state) => state.permission);
  const fetchStaffTrigger = useStore((state) => state.fetchStaffTrigger);
  const blockedFetchTrigger = useStore((state) => state.blockedFetchTrigger);
  const setBlockedStaffList = useStore((state) => state.setBlockedStaffList);

  // fetch staff
  useGetStaff({ email: user?.email, fetchStaffTrigger, setStaffList });
  useGetBlockedStaff({
    email: user?.email,
    blockedFetchTrigger,
    setBlockedStaffList,
  });

  // notifications
  const setNotifications = useStore((state) => state.setNotifications);
  const notificationFetchTrigger = useStore(
    (state) => state.notificationFetchTrigger,
  );
  const readNotification = useStore((state) => state.readNotification);

  useGetAllNotification({
    email: user?.email,
    setNotifications,
    notificationFetchTrigger,
    productFetchTrigger,
  });

  // for setting analytics
  const setProductSales = useStore((state) => state.setProductSales);
  const setDailyRevenue = useStore((state) => state.setDailyRevenue);
  const dailyRevenueDate = useStore((state) => state.dailyRevenueDate);
  const monthlyRevenueYear = useStore((state) => state.monthlyRevenueYear);

  useGetAnalytics({
    email: user?.email,
    fetchMembersTrigger,
    membershipsFetchTrigger,
    productFetchTrigger,
    setActivePlans,
    setMembershipTrends,
    setMonthlyRevenue,
    setDailyRevenue,
    setProductSales,
    monthlyRevenueYear,
    dailyRevenueDate,
    selectedYear,
  });
  return (
    <main className="flex min-h-full w-full bg-neutral-100">
      {/* backdrop */}
      {showBackdrop && <Backdrop />}

      {adminProfile && <UpdateProfileImage profile={adminProfile} />}

      {/* show modal */}
      {modal ? <Modal message={modal} /> : null}

      {/* show confirmation modal */}
      {confirmModal ? <ConfirmationModal message={confirmModal} /> : null}

      {/* show payment confirmation modal */}
      {showPaymentConfirmationModal ? (
        <PaymentConfirmation info={showPaymentConfirmationModal} />
      ) : null}

      {/* show membership plan archive */}
      {showArchivedPlans && <MembershipPlanArchive />}

      {/* show edit membership form */}
      {showEditPlan && <EditMembershipPlan />}

      {/* show equipment details */}
      {equipmentInfo && <ViewEquipment info={equipmentInfo} />}

      {/* show product details */}
      {productDetails && <ProductDetails data={productDetails} />}

      {/* show sell product */}
      {sellProduct && <SellProduct data={sellProduct} />}

      {/* show transaction confirmation*/}
      {transactionDetails && <ConfirmTransaction info={transactionDetails} />}

      {pendingOrdersPanel && <PendingOrdersPanel />}

      {viewProof && <ProofOfPaymentPanel proof={viewProof} />}

      {/* show report agreement */}
      {showReportAgreement && <ReportAgreement />}

      {/* view member review */}
      {viewReview && <ViewReviewDetails info={viewReview} />}

      {/* show incident report view modal */}
      {incidentReportInfo && (
        <PopupIncidentReportView info={incidentReportInfo} />
      )}
      {readNotification && <ViewNotification notification={readNotification} />}

      {/* show permission modal */}
      {permission && <Permission />}
      <SideBar />
      <div className="h-full w-full pt-16 pl-18">
        <Header />
        <Outlet />
      </div>
    </main>
  );
};

export default HomeLayout;
