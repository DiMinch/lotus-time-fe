import { useState } from 'react'
import { type AlertProps } from '@mui/material'

interface SnackbarState {
    open: boolean
    message: string
    severity: AlertProps['severity']
}

export const useLotusSnackBarHook = () => {
    const [snackbar, setSnackbar] = useState<SnackbarState>({
        open: false,
        message: '',
        severity: 'info'
    })

    const showSnackBar = (message: string, severity: AlertProps['severity'] = 'info') => {
        setSnackbar({ open: true, message, severity })
    }

    const showError = (message: string) => {
        showSnackBar(message, 'error')
    }

    const showSuccess = (message: string) => {
        showSnackBar(message, 'success')
    }

    const showInfo = (message: string) => {
        showSnackBar(message, 'info')
    }

    const showWarning = (message: string) => {
        showSnackBar(message, 'warning')
    }

    const hideSnackBar = () => {
        setSnackbar((prev) => ({ ...prev, open: false }))
    }

    const clearMessage = () => {
        setSnackbar((prev) => ({ ...prev, message: '' }))
    }

    return { snackbar, showSnackBar, showError, showSuccess, showInfo, showWarning, hideSnackBar, clearMessage }
}
