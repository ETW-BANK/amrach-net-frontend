import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import ProtectedRoute from "@/context/ProtectedRoute";
import RequireRole from "@/components/RequireRole";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Index from "./pages/index";
import NotFound from "./pages/NotFound";
import Login from "./pages/auth/Login";
import SignUp from "./pages/auth/SignUp";
import PasswordReset from "./pages/auth/PasswordReset";
import Dashboard from "@/components/dashboard/Dashboard";
import Users from "@/components/dashboard/Users";
import Reports from "@/components/dashboard/Reports";
import Settings from "@/components/dashboard/Settings";
import Account from "@/pages/account/Account";
import SupplierSignUp from "@/pages/auth/SupplierSignUp";
import Products from "@/pages/account/Products";
import ProductList from "./pages/products/ProductList";
import ProductDetail from "./pages/products/ProductDetail";
import Cart from "./pages/cart/Cart";
import RFQList from "./pages/rfq/RFQList";
import RFQCreate from "./pages/rfq/RFQCreate";
import RFQDetail from "./pages/rfq/RFQDetail";
import QuoteCompare from "./pages/rfq/QuoteCompare";
import POList from "./pages/purchase-orders/POList";
import PODetail from "./pages/purchase-orders/PODetail";
import CategoryManagement from "./pages/dashboard/CategoryManagement";
import AdminCompanies from "@/pages/admin/AdminCompanies";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AuthProvider>
          <Routes>
            {/* Public */}
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/forgot-password" element={<PasswordReset />} />
            <Route path="/signup/supplier" element={<SupplierSignUp />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />

            <Route path="/rfq" element={<RFQList />} />
            <Route path="/rfq/new" element={<RFQCreate />} />
            <Route path="/rfq/:id" element={<RFQDetail />} />
            <Route path="/rfq/:id/compare" element={<QuoteCompare />} />
            <Route path="/purchase-orders" element={<POList />} />
            <Route path="/purchase-orders/:id" element={<PODetail />} />

            {/* Authenticated (any role) */}
            <Route element={<ProtectedRoute />}>
              <Route path="/account" element={<Account />} />
              <Route path="/account/products" element={<Products />} />

              {/* Admin-only dashboard */}
              <Route element={<RequireRole roles={["Admin", "SuperAdmin"]} />}>
                <Route path="/dashboard" element={<DashboardLayout />}>
                  <Route index element={<Dashboard />} />
                  <Route path="users" element={<Users />} />
                  <Route path="reports" element={<Reports />} />
                  <Route path="settings" element={<Settings />} />
                  <Route path="categories" element={<CategoryManagement />} />
                  {/* Company verification — mounted inside the dashboard layout */}
                  <Route path="supplier-verification" element={<AdminCompanies />} />
                  <Route path="companies" element={<AdminCompanies />} />
                </Route>
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;