import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import Alert from '@mui/material/Alert'

function StatusMessage({ loading, error, empty, emptyText }) {
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
        <CircularProgress aria-label="Se incarca" />
      </Box>
    )
  }

  if (error) {
    return <Alert severity="error">A aparut o eroare: {error}</Alert>
  }

  if (empty) {
    return <Alert severity="info">{emptyText}</Alert>
  }

  return null
}

export default StatusMessage
