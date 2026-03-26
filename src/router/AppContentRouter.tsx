import { lazy, Suspense } from 'react'

import { Navigate, Route, Routes } from 'react-router-dom'

import { CircularProgress, Box } from '@mui/material'

import NotFoundPage from '@/components/NotFoundPage'

// import GroupRoute from './GroupRoute'
// import { Group } from '@/consts/group'

// Lazy load pages for code splitting
const Dashboard = lazy(() => import('@/pages/Dashboard'))
const Statements = lazy(() => import('@/pages/Statements'))
const Reports = lazy(() => import('@/pages/Reports'))

const AppContentRouter = () => {
  return (
    <Suspense
      fallback={
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh'
          }}
        >
          <CircularProgress />
        </Box>
      }
    >
      <Routes>
        <Route path="/menu" element={<Dashboard />} />
        <Route path="/settings" element={<Dashboard />} />
        <Route path="/statements" element={<Statements />} />
        <Route path="/reports" element={<Reports />} />
        {/* Add more routes here */}

        <Route path="/" element={<Navigate to="/menu" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}

export default AppContentRouter

