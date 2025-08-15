import {
    Card,
    CardContent,
    Chip,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography
} from '@mui/material'

interface ScheduleItem {
    id: string
    className: string
    teacher: string
    room: string
    time: string
    type: 'main' | 'ta'
}

interface LotusScheduleTableProps {
    title: string
    schedules: ScheduleItem[]
}

export const LotusScheduleTable: React.FC<LotusScheduleTableProps> = ({
    title,
    schedules
}: LotusScheduleTableProps) => {
    return (
        <Card>
            <CardContent>
                <Typography variant='h6' sx={{ mb: 2, fontWeight: 'bold' }}>
                    {title}
                </Typography>
                <TableContainer>
                    <Table size='small'>
                        <TableHead>
                            <TableRow>
                                <TableCell>Lớp</TableCell>
                                <TableCell>Giáo viên</TableCell>
                                <TableCell>Phòng</TableCell>
                                <TableCell>Thời gian</TableCell>
                                <TableCell>Loại</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {schedules.map((schedule) => (
                                <TableRow key={schedule.id}>
                                    <TableCell>{schedule.className}</TableCell>
                                    <TableCell>{schedule.teacher}</TableCell>
                                    <TableCell>{schedule.room}</TableCell>
                                    <TableCell>{schedule.time}</TableCell>
                                    <TableCell>
                                        <Chip
                                            label={schedule.type === 'main' ? 'Chính' : 'Trợ giảng'}
                                            color={schedule.type === 'main' ? 'primary' : 'secondary'}
                                            size='small'
                                        />
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </CardContent>
        </Card>
    )
}
