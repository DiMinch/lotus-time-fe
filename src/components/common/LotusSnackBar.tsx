import { Snackbar, type SnackbarProps, Alert, type AlertProps, type SnackbarCloseReason } from '@mui/material'

interface LotusSnackBarProps extends Omit<SnackbarProps, 'children'> {
    message: string
    severity?: AlertProps['severity']
    variant?: AlertProps['variant']
    onMessageClear?: () => void
    alertSx?: AlertProps['sx']
    showCloseButton?: boolean
}

const LotusSnackBar = (props: LotusSnackBarProps) => {
    const {
        message,
        severity = 'error',
        variant = 'filled',
        onMessageClear,
        alertSx,
        showCloseButton = true,
        autoHideDuration = 4000,
        anchorOrigin = { vertical: 'bottom', horizontal: 'center' },
        slotProps,
        onClose,
        ...otherProps
    } = props

    const handleClose = (event?: any | Event, reason?: SnackbarCloseReason) => {
        if (reason === 'clickaway') {
            return
        }
        onClose?.(event, reason as SnackbarCloseReason)
    }

    const handleExited = () => {
        onMessageClear?.()
    }

    return (
        <Snackbar
            autoHideDuration={autoHideDuration}
            anchorOrigin={anchorOrigin}
            onClose={handleClose}
            slotProps={{
                ...slotProps,
                transition: {
                    ...slotProps?.transition,
                    onExited: handleExited
                }
            }}
            {...otherProps}
        >
            <Alert
                onClose={showCloseButton ? handleClose : undefined}
                severity={severity}
                variant={variant}
                sx={{
                    width: '100%',
                    fontWeight: 'bold',
                    fontSize: '16px',
                    '& .MuiIconButton-root': {
                        outline: 'none',
                        boxShadow: 'none'
                    },
                    '& .MuiIconButton-root:active': {
                        outline: 'none',
                        boxShadow: 'none'
                    },
                    '& .MuiIconButton-root:hover': {
                        outline: 'none',
                        boxShadow: 'none'
                    },
                    ...alertSx
                }}
            >
                {message}
            </Alert>
        </Snackbar>
    )
}

export default LotusSnackBar
