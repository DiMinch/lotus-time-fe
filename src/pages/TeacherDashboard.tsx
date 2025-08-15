import { useState, useEffect } from 'preact/hooks'
import { useNavigate } from 'react-router-dom'
import {
    Grid,
    Box,
    Card,
    CardContent,
    Typography,
    Table,
    TableBody,
    TableHead,
    TableContainer,
    TableCell,
    TableRow,
    Chip
} from '@mui/material'
import {
    People as PeopleIcon,
    Schedule as ScheduleIcon,
    Assignment as AssignmentIcon,
    Notifications as NotificationIcon
} from '@mui/icons-material'
import {
    LotusStatCard,
    LotusQuickActionGrid,
    LotusDashboardHeader,
    LotusDashboardLayout
} from '../components/dashboard'
import LotusButton from '../components/common/LotusButton'
import { useLotusSnackBarHook } from '../hooks/useLotusSnackBarHook'

interface TeacherStats {
    totalClasses: number
    totalStudents: number
    todaySchedules: number
    pendingAttendance: number
}

interface TodaySchedule {
    id: string
    className: string
    room: string
    time: string
    type: 'main' | 'ta'
    studentCount: number
    attendanceMarked: boolean
}

const TeacherDashboard: React.FC = () => {
    const [stats, setStats] = useState<TeacherStats>({
        totalClasses: 0,
        totalStudents: 0,
        todaySchedules: 0,
        pendingAttendance: 0
    })
    const [todaySchedules, setTodaySchedules] = useState<TodaySchedule[]>([])
    const [loading, setLoading] = useState(true)

    const navigate = useNavigate()
    const { showError } = useLotusSnackBarHook()

    useEffect(() => {
        fetchDashboardData()
    }, [])

    const fetchDashboardData = async () => {
        try {
            setLoading(true)
            // Mock Data - replace with actual API calls
            setStats({
                totalClasses: 4,
                totalStudents: 48,
                todaySchedules: 3,
                pendingAttendance: 2
            })

            setTodaySchedules([
                {
                    id: '1',
                    className: 'L01',
                    room: 'Room 1',
                    time: '14:00 - 15:30',
                    type: 'main',
                    studentCount: 12,
                    attendanceMarked: false
                },
                {
                    id: '2',
                    className: 'L02',
                    room: 'Room 1',
                    time: '16:00 - 17:30',
                    type: 'main',
                    studentCount: 15,
                    attendanceMarked: true
                },
                {
                    id: '3',
                    className: 'L12',
                    room: 'Room 2',
                    time: '18:00 - 19:30',
                    type: 'ta',
                    studentCount: 10,
                    attendanceMarked: false
                }
            ])
        } catch (error: any) {
            showError(error?.message || 'Không thể tải dữ liệu dashboard.')
        } finally {
            setLoading(false)
        }
    }

    const handleAttendance = (scheduleId: string) => {
        navigate(`/attendance/${scheduleId}`)
    }

    // Stats data for StatCard
    const statsData = [
        { icon: <PeopleIcon />, value: stats.totalClasses, label: 'Lớp đang dạy', iconColor: '#1976d2' },
        { icon: <PeopleIcon />, value: stats.totalStudents, label: 'Tổng học sinh', iconColor: '#388e3c' },
        { icon: <ScheduleIcon />, value: stats.todaySchedules, label: 'Lịch hôm nay', iconColor: '#f57c00' },
        { icon: <AssignmentIcon />, value: stats.pendingAttendance, label: 'Chưa điểm danh', iconColor: '#d32f2f' }
    ]

    // Quick actions data
    const quickActions = [
        {
            icon: <ScheduleIcon />,
            label: 'Xem lịch dạy',
            onClick: () => navigate('/teacher-schedule')
        },
        {
            icon: <AssignmentIcon />,
            label: 'Điểm danh',
            onClick: () => navigate('/attendance-list')
        },
        {
            icon: <NotificationIcon />,
            label: 'Gửi thông báo',
            onClick: () => navigate('/notifications')
        },
        {
            icon: <PeopleIcon />,
            label: 'Lớp của tôi',
            onClick: () => navigate('/my-classes')
        }
    ]

    const getScheduleStatusColor = (marked: boolean) => {
        return marked ? 'success' : 'warning'
    }

    const getScheduleStatusText = (marked: boolean) => {
        return marked ? 'Đã điểm danh' : 'Chưa điểm danh'
    }

    return (
        <LotusDashboardLayout>
            <LotusDashboardHeader title='Teacher Dashboard' settingsPath='/teacher-profile' />
            <Box sx={{ p: 3 }}>
                {/* Stats Cards */}
                <Grid container spacing={3} sx={{ mb: 4 }}>
                    {statsData.map((stat, index) => (
                        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                            <LotusStatCard {...stat} />
                        </Grid>
                    ))}
                </Grid>
                {/* Quick Actions */}
                <LotusQuickActionGrid title='Thao tác nhanh' actions={quickActions} />

                {/* Today's Schedule */}
                <Card>
                    <CardContent>
                        <Typography variant='h6' sx={{ mb: 2, fontWeight: 'bold' }}>
                            Lịch dạy hôm nay
                        </Typography>
                        <TableContainer>
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Lớp</TableCell>
                                        <TableCell>Phòng</TableCell>
                                        <TableCell>Thời gian</TableCell>
                                        <TableCell>Vai trò</TableCell>
                                        <TableCell>Sĩ số</TableCell>
                                        <TableCell>Trạng thái điểm danh</TableCell>
                                        <TableCell>Thao tác</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {todaySchedules.map((schedule) => (
                                        <TableRow key={schedule.id}>
                                            <TableCell>{schedule.className}</TableCell>
                                            <TableCell>{schedule.room}</TableCell>
                                            <TableCell>{schedule.time}</TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={schedule.type === 'main' ? 'Giáo viên chính' : 'Trợ giảng'}
                                                    color={schedule.type === 'main' ? 'primary' : 'secondary'}
                                                    size='small'
                                                />
                                            </TableCell>
                                            <TableCell>{schedule.studentCount}</TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={getScheduleStatusText(schedule.attendanceMarked)}
                                                    color={getScheduleStatusColor(schedule.attendanceMarked)}
                                                    size='small'
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <LotusButton
                                                    size='small'
                                                    onClick={() => handleAttendance(schedule.id)}
                                                    disabled={schedule.attendanceMarked}
                                                >
                                                    {schedule.attendanceMarked ? 'Đã điểm danh' : 'Điểm danh'}
                                                </LotusButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </CardContent>
                </Card>
            </Box>
        </LotusDashboardLayout>
    )
}

export default TeacherDashboard
