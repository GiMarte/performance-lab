import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import Register from "./pages/Register";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Workouts = lazy(() => import("./pages/Workouts"));
const Training = lazy(() => import("./pages/Training"));
const Sleep = lazy(() => import("./pages/Sleep"));
const Focus = lazy(() => import("./pages/Focus"));
const Reaction = lazy(() => import("./pages/Reaction"));

const PageLoader = (): JSX.Element => (
  <div className="shell-page-loader d-flex align-items-center justify-content-center text-center">
    Loading...
  </div>
);

function App(): JSX.Element {
  return (
    <Routes>
      <Route path="/auth/login" element={<Login />} />
      <Route path="/auth/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Sidebar />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route
            path="/dashboard"
            element={(
              <Suspense fallback={<PageLoader />}>
                <Dashboard />
              </Suspense>
            )}
          />
          <Route
            path="/workouts"
            element={(
              <Suspense fallback={<PageLoader />}>
                <Workouts />
              </Suspense>
            )}
          />
          <Route
            path="/training"
            element={(
              <Suspense fallback={<PageLoader />}>
                <Training />
              </Suspense>
            )}
          />
          <Route
            path="/sleep"
            element={(
              <Suspense fallback={<PageLoader />}>
                <Sleep />
              </Suspense>
            )}
          />
          <Route
            path="/focus"
            element={(
              <Suspense fallback={<PageLoader />}>
                <Focus />
              </Suspense>
            )}
          />
          <Route
            path="/reaction"
            element={(
              <Suspense fallback={<PageLoader />}>
                <Reaction />
              </Suspense>
            )}
          />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
