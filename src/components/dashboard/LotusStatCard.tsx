import { Card, CardContent, Typography, Box } from '@mui/material'
import { type ReactNode } from 'react'

interface StatCardProps {
    icon: ReactNode
    value: string | number
    label: string
    iconColor?: string
}

export const LotusStatCard: React.FC<StatCardProps> = ({ icon, value, label, iconColor = '#1976d2' }) => {
    return (
        <Card>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                    sx={{
                        fontSize: 40,
                        color: iconColor,
                        mb: 1
                    }}
                >
                    {icon}
                </Box>
                <Typography variant='h4' fontWeight='bold'>
                    {value}
                </Typography>
                <Typography variant='body2' color='textSecondary'>
                    {label}
                </Typography>
            </CardContent>
        </Card>
    )
}
