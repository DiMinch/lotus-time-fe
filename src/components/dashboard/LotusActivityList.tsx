import { Card, CardContent, Typography, Box } from '@mui/material'
import { type ReactNode } from 'react'

interface Activity {
    id: string
    icon: ReactNode
    description: string
    timestamp: string
}

interface LotusActivityListProps {
    title: string
    activities: Activity[]
    maxHeight?: number
}

export const LotusActivityList: React.FC<LotusActivityListProps> = ({
    title,
    activities,
    maxHeight = 300
}: LotusActivityListProps) => {
    return (
        <Card>
            <CardContent>
                <Typography variant='h6' sx={{ mb: 2, fontWeight: 'bold' }}>
                    {title}
                </Typography>
                <Box sx={{ maxHeight, overflow: 'auto' }}>
                    {activities.map((activity) => (
                        <Box
                            key={activity.id}
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 2,
                                mb: 1,
                                padding: 1,
                                borderRadius: 1,
                                '&:hover': { bgcolor: '#f5f5f5' }
                            }}
                        >
                            {activity.icon}
                            <Box sx={{ flex: 1 }}>
                                <Typography variant='body2'>{activity.description}</Typography>
                                <Typography variant='caption' color='textSecondary'>
                                    {activity.timestamp}
                                </Typography>
                            </Box>
                        </Box>
                    ))}
                </Box>
            </CardContent>
        </Card>
    )
}
