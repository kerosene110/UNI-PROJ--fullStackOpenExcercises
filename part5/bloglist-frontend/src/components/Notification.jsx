import { Alert } from '@mui/material'

const SuccessNotification = ({ message }) => {
  if (message === null) {
    return null
  }
  return <Alert style={{ marginTop: 10, marginBottom: 10 }} severity="success">{message}</Alert>
}

const ErrorNotification = ({ message }) => {
  if (message === null) {
    return null
  }
  return <Alert style={{ marginTop: 10, marginBottom: 10 }} severity="error">{message}</Alert>
}

export { SuccessNotification, ErrorNotification }