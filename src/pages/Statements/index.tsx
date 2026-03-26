import { useEffect, useState } from 'react'

import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  CircularProgress
} from '@mui/material'

interface StatementItem {
  id: number
  date: string
  description: string
  amount: number
  status: string
}

const Statements = () => {
  const navigate = useNavigate()
  const [statements, setStatements] = useState<StatementItem[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let didCancel = false

    const fetchStatements = async () => {
      setLoading(true)
      try {
        // TODO: Replace with actual API call
        // const result = await listStatementsCall()
        
        // Simulated API call
        await new Promise((resolve) => setTimeout(resolve, 800))
        
        if (!didCancel) {
          const mockData = [
            {
              id: 1,
              date: '2026-01-15',
              description: 'Statement ejemplo 1',
              amount: 1250.0,
              status: 'Completado'
            },
            {
              id: 2,
              date: '2026-01-10',
              description: 'Statement ejemplo 2',
              amount: 850.0,
              status: 'Completado'
            },
            {
              id: 3,
              date: '2026-01-05',
              description: 'Statement ejemplo 3',
              amount: 2100.0,
              status: 'Pendiente'
            }
          ]
          setStatements(mockData)
          toast.info('Statements cargados correctamente.', {
            position: 'bottom-right'
          })
        }
      } catch (error) {
        if (!didCancel) {
          toast.error('¡Error cargando statements!', {
            position: 'bottom-right'
          })
        }
      }
      setLoading(false)
    }

    fetchStatements()

    return () => {
      didCancel = true
    }
  }, [])

  const handleRowClick = (statement: StatementItem) => {
    // TODO: Navigate to statement details
    // navigate('/statements/details', { state: { statement } })
    console.log('Clicked statement:', statement)
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
          Statements
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Visualiza y administra tus statements. Ejemplo de página con tabla MUI.
        </Typography>
      </Box>

      <TableContainer component={Paper} elevation={2}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Fecha</TableCell>
              <TableCell>Descripción</TableCell>
              <TableCell align="right">Monto</TableCell>
              <TableCell>Estado</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : (
              statements
                .sort((a, b) => a.date.localeCompare(b.date))
                .map((statement) => (
                  <TableRow
                    key={statement.id}
                    hover
                    onClick={() => handleRowClick(statement)}
                    sx={{ cursor: 'pointer' }}
                  >
                    <TableCell>{statement.id}</TableCell>
                    <TableCell>{statement.date}</TableCell>
                    <TableCell>{statement.description}</TableCell>
                    <TableCell align="right">
                      ${statement.amount.toLocaleString()}
                    </TableCell>
                    <TableCell>{statement.status}</TableCell>
                  </TableRow>
                ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  )
}

export default Statements

