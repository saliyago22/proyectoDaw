import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import OffersTabsPage from "../pages/OffersTabsPage";
import ProductDetailPage from "../pages/ProductDetailPage";
import LoginPage from "../pages/LoginPage";
import SignUpPage from "../pages/SingUpPage";
import PerfilReaderHeader from "../pages/PerfilReaderHeader";
import NewDealPage from "../pages/newDealPage";
import DealEditPage from "../pages/DealEditPage";
import EditProfilePage from "../pages/EditProfilePage";
import SearchResultsPage from "../pages/SearchResultPage";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard/daily-comparison" replace />} />

        {/* AUTH */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />

        {/* DASHBOARD */}
        <Route path="/dashboard">
          <Route path="daily-comparison" element={<OffersTabsPage />} />
          <Route path="perfil/:username" element={<PerfilReaderHeader />} />

        </Route>

        {/* PRODUCTO */}
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="deals/new" element={<NewDealPage />} />
        <Route path="/deals/:id/edit" element={<DealEditPage />} />
        <Route path="/profile/:id/edit" element={<EditProfilePage />} />
        <Route path="/search" element={<SearchResultsPage />} />

        {/* 404 */}
        <Route path="*" element={<div>404 - Page not found</div>} />
      </Routes>
    </BrowserRouter>
  );
}
