import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'

import { useAppDispatch, useAppSelector } from './app/hooks'
import { loadSession } from './features/auth/authSlice'

import RequireAuth from './routes/RequireAuth'
import RequireAdmin from './routes/RequireAdmin'
import RequireCompanyAssigned from './routes/RequireCompanyAssigned'
import RequireRole from './routes/RequireRole'

import PrivateLayout from './layouts/PrivateLayout'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DashboardPage from './pages/DashboardPage'
import ProfilePage from './pages/ProfilePage'
import AdminUsersPage from './pages/AdminUsersPage'
import AssignCompanyPage from './pages/AssignCompanyPage'
import MyCompanyPage from './pages/MyCompanyPage'
import AdminCompaniesPage from './pages/admin/AdminCompaniesPage'
import AdminCompanyDetailPage from './pages/admin/AdminCompanyDetailPage'
import AdminServicesPage from './pages/admin/AdminServicesPage'
import AdminServiceDetailPage from './pages/admin/AdminServiceDetailPage'
import AdminSalesPage from './pages/admin/AdminSalesPage'
import AdminSaleDetailPage from './pages/admin/AdminSaleDetailPage'
import CompanyServicesPage from './pages/company/CompanyServicesPage'
import CompanyServiceDetailPage from './pages/company/CompanyServiceDetailPage'
import CompanySalesPage from './pages/company/CompanySalesPage'
import CompanySaleDetailPage from './pages/company/CompanySaleDetailPage'
import VendorServicesPage from './pages/vendor/VendorServicesPage'
import VendorServiceDetailPage from './pages/vendor/VendorServiceDetailPage'
import VendorSalesPage from './pages/vendor/VendorSalesPage'
import VendorSaleDetailPage from './pages/vendor/VendorSaleDetailPage'
import VendorSaleCreatePage from './pages/vendor/VendorSaleCreatePage'
import NotFoundPage from './pages/NotFoundPage'

function AppBootstrap() {
  const dispatch = useAppDispatch()
  const accessToken = useAppSelector((s) => s.auth.accessToken)
  const user = useAppSelector((s) => s.auth.user)
  const loading = useAppSelector((s) => s.auth.loading)

  useEffect(() => {
    if (accessToken && !user && !loading) {
      dispatch(loadSession())
    }
  }, [accessToken, dispatch, loading, user])

  return null
}

export default function App() {
  return (
    <>
      <AppBootstrap />
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<Navigate to="/app/dashboard" replace />}
          />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route element={<RequireAuth />}>
            <Route path="/app" element={<PrivateLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="onboarding/assign-company" element={<AssignCompanyPage />} />
              <Route path="company/my" element={<MyCompanyPage />} />

              <Route element={<RequireCompanyAssigned />}>
                <Route path="dashboard" element={<DashboardPage />} />

                <Route element={<RequireRole allowed={['EMPRESA']} />}>
                  <Route path="company/services" element={<CompanyServicesPage />} />
                  <Route path="company/services/:id" element={<CompanyServiceDetailPage />} />
                  <Route path="company/sales" element={<CompanySalesPage />} />
                  <Route path="company/sales/:id" element={<CompanySaleDetailPage />} />
                </Route>

                <Route element={<RequireRole allowed={['VENDEDOR']} />}>
                  <Route path="vendor/services" element={<VendorServicesPage />} />
                  <Route path="vendor/services/:id" element={<VendorServiceDetailPage />} />
                  <Route path="vendor/sales" element={<VendorSalesPage />} />
                  <Route path="vendor/sales/new" element={<VendorSaleCreatePage />} />
                  <Route path="vendor/sales/:id" element={<VendorSaleDetailPage />} />
                </Route>
              </Route>

              <Route path="profile" element={<ProfilePage />} />

              <Route element={<RequireAdmin />}>
                <Route path="admin/users" element={<AdminUsersPage />} />
                <Route path="admin/companies" element={<AdminCompaniesPage />} />
                <Route path="admin/companies/:id" element={<AdminCompanyDetailPage />} />
                <Route path="admin/services" element={<AdminServicesPage />} />
                <Route path="admin/services/:id" element={<AdminServiceDetailPage />} />
                <Route path="admin/sales" element={<AdminSalesPage />} />
                <Route path="admin/sales/:id" element={<AdminSaleDetailPage />} />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>

      <ToastContainer position="top-right" autoClose={3000} />
    </>
  )
}
