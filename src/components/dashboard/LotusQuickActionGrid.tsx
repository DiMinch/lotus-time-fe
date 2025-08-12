import { Grid, Card, CardContent, Typography } from '@mui/material'
import { type ReactNode } from 'react'
import LotusButton from '../common/LotusButton'

interface QuickAction {
    icon: ReactNode
    label: string
    onClick: () => void
}

interface LotusQuickActionGridProps {
    title: string
    actions: QuickAction[]
}

export const LotusQuickActionGrid: React.FC<LotusQuickActionGridProps> = ({ title, actions }) => {
    return (
        <Card sx={{ mb: 4 }}>
            <CardContent>
                <Typography variant='h6' sx={{ mb: 2, fontWeight: 'bold' }}>
                    {title}
                </Typography>
                <Grid container spacing={2}>
                    {actions.map((action, index) => (
                        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                            <LotusButton fullWidth startIcon={action.icon} onClick={action.onClick}>
                                {action.label}
                            </LotusButton>
                        </Grid>
                    ))}
                </Grid>
            </CardContent>
        </Card>
    )
}

// Usage example
// <QuickActionGridLotus
//     title="Quick Actions"
//     actions={[
//         { icon: <SomeIcon />, label: 'Action 1', onClick: () => console.log('Action 1 clicked') },
//         { icon: <SomeIcon />, label: 'Action 2', onClick: () => console.log('Action 2 clicked') },
//         { icon: <SomeIcon />, label: 'Action 3', onClick: () => console.log('Action 3 clicked') },
//         { icon: <SomeIcon />, label: 'Action 4', onClick: () => console.log('Action 4 clicked') }
//     ]}
// />
