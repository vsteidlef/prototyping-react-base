import { useCallback, useEffect, useState } from 'react'
import { toast } from 'react-toastify'

import {
  Box,
  Button,
  CircularProgress,
  Grid,
  Paper,
  TextField,
  Typography
} from '@mui/material'
import CloudDownloadIcon from '@mui/icons-material/CloudDownload'
import RefreshIcon from '@mui/icons-material/Refresh'

interface ReportItem {
  id: number
  title: string
  type: string
  createdAt: string
  status: string
}

const Reports = () => {
  const isEmpty = (value: unknown): boolean => {
    return (
      value === null ||
      value === undefined ||
      value === '' ||
      (Array.isArray(value) && value.length === 0) ||
      (typeof value === 'object' && Object.keys(value).length === 0)
    )
  }

  const [reports, setReports] = useState<ReportItem[]>([])
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [selectedType, setSelectedType] = useState('')
  const [loadingReports, setLoadingReports] = useState(false)
  const [generatingReport, setGeneratingReport] = useState(false)

  useEffect(() => {
    let didCancel = false

    const fetchReports = async () => {
      setLoadingReports(true)
      try {
        // TODO: Replace with actual API call
        // const result = await listReportsCall()
        
        // Simulated API call
        await new Promise((resolve) => setTimeout(resolve, 600))
        
        if (!didCancel) {
          const mockData = [
            {
              id: 1,
              title: 'Reporte Mensual - Enero 2026',
              type: 'monthly',
              createdAt: '2026-01-15',
              status: 'Completado'
            },
            {
              id: 2,
              title: 'Reporte Trimestral - Q4 2025',
              type: 'quarterly',
              createdAt: '2026-01-01',
              status: 'Completado'
            },
            {
              id: 3,
              title: 'Reporte Anual - 2025',
              type: 'annual',
              createdAt: '2025-12-31',
              status: 'Procesando'
            }
          ]
          setReports(mockData)
        }
      } catch (error) {
        if (!didCancel) {
          toast.error('¡Error cargando reportes!', {
            position: 'bottom-right'
          })
        }
      }
      setLoadingReports(false)
    }

    fetchReports()

    return () => {
      didCancel = true
    }
  }, [])

  const handleGenerateReport = useCallback(() => {
    if (!startDate || !endDate) {
      toast.warning('Por favor selecciona fechas de inicio y fin.', {
        position: 'bottom-right'
      })
      return
    }

    setGeneratingReport(true)

    // TODO: Replace with actual API call
    // const action = { start_date: startDate, end_date: endDate, type: selectedType }
    // generateReportCall(action)
    
    setTimeout(() => {
      toast.success('¡Reporte generado exitosamente!', {
        position: 'bottom-right'
      })
      setGeneratingReport(false)
      // Refresh reports list
    }, 2000)
  }, [startDate, endDate, selectedType])

  const handleDownloadReport = (reportId: number) => {
    // TODO: Implement download functionality
    // downloadReportCall(reportId)
    toast.info(`Descargando reporte ${reportId}...`, {
      position: 'bottom-right'
    })
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
          Reportes
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Genera y descarga reportes. Ejemplo de página con filtros y
          generación de archivos.
        </Typography>
      </Box>

      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Generar Nuevo Reporte
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              label="Fecha Inicio"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              label="Fecha Fin"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              select
              label="Tipo de Reporte"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              SelectProps={{ native: true }}
            >
              <option value="">Seleccionar...</option>
              <option value="monthly">Mensual</option>
              <option value="quarterly">Trimestral</option>
              <option value="annual">Anual</option>
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Button
              fullWidth
              variant="contained"
              startIcon={
                generatingReport ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  <CloudDownloadIcon />
                )
              }
              onClick={handleGenerateReport}
              disabled={generatingReport || isEmpty(startDate) || isEmpty(endDate)}
              sx={{ height: '56px' }}
            >
              {generatingReport ? 'Generando...' : 'Generar'}
            </Button>
          </Grid>
        </Grid>
      </Paper>

      <Paper elevation={2} sx={{ p: 3 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 2
          }}
        >
          <Typography variant="h6">Reportes Disponibles</Typography>
          <Button startIcon={<RefreshIcon />} size="small">
            Actualizar
          </Button>
        </Box>

        {loadingReports ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
            <CircularProgress />
          </Box>
        ) : isEmpty(reports) ? (
          <Typography color="text.secondary" sx={{ textAlign: 'center', p: 4 }}>
            No hay reportes disponibles.
          </Typography>
        ) : (
          <Grid container spacing={2}>
            {reports.map((report) => (
              <Grid item xs={12} key={report.id}>
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    '&:hover': { bgcolor: 'action.hover' }
                  }}
                >
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      {report.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Creado: {report.createdAt} • Estado: {report.status}
                    </Typography>
                  </Box>
                  <Button
                    variant="outlined"
                    startIcon={<CloudDownloadIcon />}
                    onClick={() => handleDownloadReport(report.id)}
                    disabled={report.status !== 'Completado'}
                  >
                    Descargar
                  </Button>
                </Paper>
              </Grid>
            ))}
          </Grid>
        )}
      </Paper>
    </Box>
  )
}

export default Reports

