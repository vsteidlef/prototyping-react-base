import { Routes, Route } from 'react-router-dom'

import AppContent from '@/components/AppContent'
import Login from '@/components/Login'
import PrivateRoute from './PrivateRoute'

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route element={<PrivateRoute />}>
        <Route path="/*" element={<AppContent />} />
      </Route>
    </Routes>
  )
}
