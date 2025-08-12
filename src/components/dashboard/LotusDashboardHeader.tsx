import { Box, Typography, IconButton } from '@mui/material'
import { Settings as SettingsIcon, ExitToApp as LogoutIcon } from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'

interface LotusDashBoardHeaderProps {
    title: string
    onLogout?: () => void
    settingsPath?: string
}

export const LotusDashboardHeader: React.FC<LotusDashBoardHeaderProps> = ({
    title,
    onLogout,
    settingsPath = '/settings'
}: LotusDashBoardHeaderProps) => {
    const navigate = useNavigate()

    const handleLogOut = () => {
        if (onLogout) {
            onLogout()
        } else {
            localStorage.removeItem('token')
            navigate('/login')
        }
    }

    return (
        <Box
            sx={{
                bgcolor: 'white',
                p: 2,
                borderBottom: '1px solid #e0e0e0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}
        >
            <Typography variant='h4' sx={{ fontWeight: 'bold', color: 'var(--primary-text-color)' }}>
                {title}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
                <IconButton onClick={() => navigate(settingsPath)} color='primary'>
                    <SettingsIcon />
                </IconButton>
                <IconButton onClick={handleLogOut} color='error'>
                    <LogoutIcon />
                </IconButton>
            </Box>
        </Box>
    )
}
