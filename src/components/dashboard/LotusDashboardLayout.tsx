import { Box } from '@mui/material'
import { type ReactNode } from 'react'
import LotusSnackBar from '../common/LotusSnackBar'
import { useLotusSnackBarHook } from '../../hooks/useLotusSnackBarHook'

interface LotusDashboardLayoutProps {
    children: ReactNode
    withSnackBar?: boolean
}

export const LotusDashboardLayout: React.FC<LotusDashboardLayoutProps> = ({ children, withSnackBar = true }) => {
    const { snackbar, hideSnackBar, clearMessage } = useLotusSnackBarHook()

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
            {children}
            {withSnackBar && (
                <LotusSnackBar
                    open={snackbar.open}
                    message={snackbar.message}
                    severity={snackbar.severity}
                    onClose={hideSnackBar}
                    onMessageClear={clearMessage}
                />
            )}
        </Box>
    )
}
