import { createBrowserRouter, Outlet } from "react-router";
import Signup from "../pages/Signup.jsx";
import Signin from "../pages/Signin.jsx";
import MainLayout from "../layouts/MainLayout.jsx";
import Home from "../pages/Home.jsx";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import PrivateRoute from "../routes/PrivateRoute.jsx";
import DashboardHome from "../pages/dashboard/DashboardHome.jsx";
import ManageUsers from "../pages/dashboard/ManageUsers.jsx";
import ManageTasks from "../pages/dashboard/ManageTasks.jsx";
import WithdrawRequests from "../pages/dashboard/WithdrawRequests.jsx";
import AddTask from "../pages/dashboard/AddTask.jsx";
import MyTasks from "../pages/dashboard/MyTasks.jsx";
import ReviewSubmissions from "../pages/dashboard/ReviewSubmissions.jsx";
import PurchaseCoins from "../pages/dashboard/PurchaseCoins.jsx";
import PaymentHistory from "../pages/dashboard/PaymentHistory.jsx";
import WorkerHome from "../pages/dashboard/WorkerHome.jsx";
import TaskList from "../pages/dashboard/TaskList.jsx";
import TaskDetails from "../pages/dashboard/TaskDetails.jsx";
import MySubmissions from "../pages/dashboard/MySubmissions.jsx";
import Withdrawals from "../pages/dashboard/Withdrawals.jsx";
import AdminRoute from "../routes/AdminRoute.jsx";
import Forbidden from "../pages/Forbidden.jsx";
import ApprovedSubmissions from "../pages/dashboard/ApprovedSubmissions.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        Component: MainLayout,
        children: [
            {
                index: true,
                Component: Home,
            },
            {
                path: "auth",
                Component: Outlet,
                children: [
                    {
                        path: "register",
                        Component: Signup,
                    },
                    {
                        path: "login",
                        Component: Signin,
                    },
                ],
            },
            {
                path: "forbidden",
                Component: Forbidden,
            },
        ],
    },
    {
        path: "/dashboard",
        element: <PrivateRoute><DashboardLayout /></PrivateRoute>,
        children: [
            {
                index: true,
                Component: DashboardHome,
            },
            {
                path: "add-task",
                Component: AddTask,
            },
            {
                path: "my-tasks",
                Component: MyTasks,
            },
            {
                path: "review",
                Component: ReviewSubmissions,
            },
            {
                path: "purchase",
                Component: PurchaseCoins,
            },
            {
                path: "payments",
                Component: PaymentHistory,
            },

            // Admin routes
            {
                path: "manage-users",
                element: <AdminRoute><ManageUsers /></AdminRoute>,
            },
            {
                path: "manage-tasks",
                element: <AdminRoute><ManageTasks /></AdminRoute>,
            },
            {
                path: "withdraw-requests",
                element: <AdminRoute><WithdrawRequests /></AdminRoute>,
            },

            // Worker routes
            {
                path: "worker-home",
                Component: WorkerHome,
            },
            {
                path: "task-list",
                Component: TaskList,
            },
            {
                path: "task/:id",
                Component: TaskDetails,
            },
            {
                path: "my-submissions",
                Component: MySubmissions,
            },
            {
                path: "approved-submissions",
                Component: ApprovedSubmissions,
            },
            {
                path: "withdrawals",
                Component: Withdrawals,
            },
        ],
    },
])

export default router;