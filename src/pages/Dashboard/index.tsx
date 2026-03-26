import { useEffect, useState } from 'react'

import { toast } from 'react-toastify'

import {
  Box,
  Card,
  CardContent,
  Grid,
  LinearProgress,
  Skeleton,
  Typography
} from '@mui/material'
import AssessmentIcon from '@mui/icons-material/Assessment'
import PeopleIcon from '@mui/icons-material/People'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'

const Dashboard = () => {
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalReports: 0,
    growthRate: 0
  })

  useEffect(() => {
    let didCancel = false

    const fetchDashboardData = async () => {
      setLoading(true)
      try {
        // TODO: Replace with actual API call
        // const result = await getDashboardStatsCall()
        
        // Simulated API call
        await new Promise((resolve) => setTimeout(resolve, 1000))
        
        if (!didCancel) {
          setStats({
            totalUsers: 1234,
            totalReports: 567,
            growthRate: 12.5
          })
          toast.info('Dashboard cargado correctamente.', {
            position: 'bottom-right'
          })
        }
      } catch (error) {
        if (!didCancel) {
          toast.error('¡Error cargando el dashboard!', {
            position: 'bottom-right'
          })
        }
      }
      setLoading(false)
    }

    fetchDashboardData()

    return () => {
      didCancel = true
    }
  }, [])

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
          Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Bienvenido. Este es un ejemplo de dashboard en tu plantilla.
        </Typography>
      </Box>

      {loading && <LinearProgress sx={{ mb: 2 }} />}

      <Grid container spacing={3}>
        <Grid item xs={12} md={6} lg={4}>
          {loading ? (
            <Skeleton variant="rectangular" width="100%" height={150} />
          ) : (
            <Card elevation={2}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <PeopleIcon
                    sx={{ fontSize: 40, color: 'primary.main', mr: 2 }}
                  />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 600 }}>
                      {stats.totalUsers}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Usuarios
                    </Typography>
                  </Box>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={75}
                  sx={{ height: 6, borderRadius: 1 }}
                />
              </CardContent>
            </Card>
          )}
        </Grid>

        <Grid item xs={12} md={6} lg={4}>
          {loading ? (
            <Skeleton variant="rectangular" width="100%" height={150} />
          ) : (
            <Card elevation={2}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <AssessmentIcon
                    sx={{ fontSize: 40, color: 'success.main', mr: 2 }}
                  />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 600 }}>
                      {stats.totalReports}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Reportes
                    </Typography>
                  </Box>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={60}
                  color="success"
                  sx={{ height: 6, borderRadius: 1 }}
                />
              </CardContent>
            </Card>
          )}
        </Grid>

        <Grid item xs={12} md={6} lg={4}>
          {loading ? (
            <Skeleton variant="rectangular" width="100%" height={150} />
          ) : (
            <Card elevation={2}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <TrendingUpIcon
                    sx={{ fontSize: 40, color: 'warning.main', mr: 2 }}
                  />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 600 }}>
                      {stats.growthRate}%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Tasa de Crecimiento
                    </Typography>
                  </Box>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={stats.growthRate * 10}
                  color="warning"
                  sx={{ height: 6, borderRadius: 1 }}
                />
              </CardContent>
            </Card>
          )}
        </Grid>
      </Grid>
    </Box>
  )
}

export default Dashboard

