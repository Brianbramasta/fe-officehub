import { Routes, Route } from 'react-router';
import AppLayout from '../layout/AppLayout';
import ProtectedOutlet from './ProtectedOutlet';
import NotFound from '@/pages/OtherPage/NotFound';
import ReferenceUiPage from '@/pages/ReferenceUiPage';
import { OfficeHubPage } from '@/features/officehub';


export default function AppRoutes() {
  return (
    <Routes>
      {/* Public auth routes (di luar dashboard chrome) */}
      <Route path="/" element={<OfficeHubPage />} />
      <Route path="/officehub/*" element={<OfficeHubPage />} />

      {/* Protected routes: cek auth dulu, baru mount dashboard chrome (AppLayout) */}
      <Route element={<ProtectedOutlet />}>
        <Route element={<AppLayout />}>
          
          
          <Route path="/reference-ui" element={<ReferenceUiPage />} />
        </Route>
      </Route>

      {/* Fallback Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
