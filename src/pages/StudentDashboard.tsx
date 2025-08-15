import { useState, useEffect } from 'preact/hooks'
import { useNavigate } from 'react-router-dom'
import {
    Grid,
    Box,
    Card,
    CardContent,
    Typography,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Divider
} from '@mui/material'
import {
    School as SchoolIcon,
    Schedule as ScheduleIcon,
    CheckCircle as CheckIcon,
    Notifications as NotificationIcon
} from '@mui/icons-material'
import { LotusStatCard, LotusDashboardHeader, LotusDashboardLayout } from '../components/dashboard'
import { useLotusSnackBarHook } from '../hooks/useLotusSnackBarHook'

interface StudentStats {
    className: string
    totalLessons: number
    attendedLessons: number
    upcomingLessons: number
}

interface UpcomingLesson {
    id: string
    date: string
    time: string
    teacher: string
    room: string
    type: 'main' | 'ta'
}

interface RecentNotification {
    id: string
    title: string
    message: string
    timestamp: string
    read: boolean
}

const StudentDashboard: React.FC = () => {
    const [stats, setStats] = useState<StudentStats>({
        className: '',
        totalLessons: 0,
        attendedLessons: 0,
        upcomingLessons: 0
    })
    const [upcomingLessons, setUpcomingLessons] = useState<UpcomingLesson[]>([])
    const [notifications, setNotifications] = useState<RecentNotification[]>([])
    const [loading, setLoading] = useState(true)

    const navigate = useNavigate()
    const { showError } = useLotusSnackBarHook()

    useEffect(() => {
        fetchStudentData()
    }, [])

    const fetchStudentData = async () => {
        try {
            setLoading(true)
            // Mock data - replace with actual API calls
            setStats({
                className: 'L06',
                totalLessons: 24,
                attendedLessons: 18,
                upcomingLessons: 6
            })

            setUpcomingLessons([
                {
                    id: '1',
                    date: 'Hôm nay',
                    time: '14:00 - 15:30',
                    teacher: 'Cô Mai',
                    type: 'main',
                    room: 'Room 1'
                },
                {
                    id: '2',
                    date: 'Thứ 3, 14/8',
                    time: '16:00 - 17:30',
                    teacher: 'Thầy Nam',
                    type: 'main',
                    room: 'Room 2'
                },
                {
                    id: '3',
                    date: 'Thứ 5, 16/8',
                    time: '18:00 - 19:30',
                    teacher: 'Ms. Sarah',
                    type: 'ta',
                    room: 'Room 1'
                }
            ])

            setNotifications([
                {
                    id: '1',
                    title: 'Thay đổi lịch học',
                    message: 'Lịch học ngày 15/8 chuyển từ 14:00 sang 15:00',
                    timestamp: '2 giờ trước',
                    read: false
                },
                {
                    id: '2',
                    title: 'Bài tập về nhà',
                    message: 'Nhớ làm bài tập Unit 5 - Grammar Focus',
                    timestamp: '1 ngày trước',
                    read: true
                },
                {
                    id: '3',
                    title: 'Kiểm tra định kỳ',
                    message: 'Kiểm tra giữa kỳ sẽ diễn ra vào ngày 20/8',
                    timestamp: '3 ngày trước',
                    read: true
                }
            ])
        } catch (error: any) {
            showError(error?.message || 'Không thể tải dữ liệu dashboard.')
        } finally {
            setLoading(false)
        }
    }

    const attendanceRate = stats.totalLessons > 0 ? Math.round((stats.attendedLessons / stats.totalLessons) * 100) : 0

    // Stats data for StatCard
    const statsData = [
        { icon: <SchoolIcon />, value: stats.className, label: 'Lớp học', iconColor: '#1976d2' },
        { icon: <ScheduleIcon />, value: stats.totalLessons, label: 'Tổng buổi học', iconColor: '#388e3c' },
        { icon: <CheckIcon />, value: stats.attendedLessons, label: 'Đã tham gia', iconColor: '#f57c00' },
        {
            icon: <ScheduleIcon />,
            value: `${attendanceRate}%`,
            label: 'Tỷ lệ tham gia',
            iconColor: attendanceRate >= 80 ? '#4caf50' : '#f44336'
        }
    ]

    const getLessonIcon = (type: 'main' | 'ta') => {
        return type === 'main' ? <SchoolIcon color='primary' /> : <SchoolIcon color='secondary' />
    }

    const getNotificationIcon = (read: boolean) => {
        return read ? <CheckIcon color='success' /> : <NotificationIcon color='warning' />
    }

    return (
        <LotusDashboardLayout>
            <LotusDashboardHeader title='Student Dashboard' settingsPath='/student-profile' />
            <Box sx={{ p: 3 }}>
                {/* Stats Cards */}
                <Grid container spacing={3} sx={{ mb: 4 }}>
                    {statsData.map((stat, index) => (
                        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                            <LotusStatCard {...stat} />
                        </Grid>
                    ))}
                </Grid>

                <Grid container spacing={3}>
                    {/* Upcoming Lessons */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Card>
                            <CardContent>
                                <Typography variant='h6' sx={{ mb: 2, fontWeight: 'bold' }}>
                                    Lịch học sắp tới
                                </Typography>
                                <List>
                                    {upcomingLessons.map((lesson, index) => (
                                        <Box key={lesson.id}>
                                            <ListItem>
                                                <ListItemIcon>{getLessonIcon(lesson.type)}</ListItemIcon>
                                                <ListItemText
                                                    primary={
                                                        <Box
                                                            sx={{
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                gap: 1
                                                            }}
                                                        >
                                                            <Typography variant='body1' fontWeight='medium'>
                                                                {lesson.date}
                                                            </Typography>
                                                            <Typography variant='body2' color='textSecondary'>
                                                                • {lesson.time}
                                                            </Typography>
                                                        </Box>
                                                    }
                                                    secondary={
                                                        <Box>
                                                            <Typography variant='body2'>
                                                                Giáo viên: {lesson.teacher}
                                                            </Typography>
                                                            <Typography variant='body2' color='textSecondary'>
                                                                {lesson.room} •{' '}
                                                                {lesson.type === 'main' ? 'Lớp chính' : 'TA'}
                                                            </Typography>
                                                        </Box>
                                                    }
                                                ></ListItemText>
                                            </ListItem>
                                            {index < upcomingLessons.length - 1 && <Divider />}
                                        </Box>
                                    ))}
                                </List>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Recent Notifications */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Card>
                            <CardContent>
                                <Typography variant='h6' sx={{ mb: 2, fontWeight: 'bold' }}>
                                    Thông báo
                                </Typography>
                                <List>
                                    {notifications.map((notification, index) => (
                                        <Box key={notification.id}>
                                            <ListItem>
                                                <ListItemIcon>{getNotificationIcon(notification.read)}</ListItemIcon>
                                                <ListItemText
                                                    primary={
                                                        <Typography
                                                            variant='body1'
                                                            fontWeight={notification.read ? 'normal' : 'medium'}
                                                        >
                                                            {notification.title}
                                                        </Typography>
                                                    }
                                                    secondary={
                                                        <Box>
                                                            <Typography variant='body2'>
                                                                {notification.message}
                                                            </Typography>
                                                            <Typography variant='caption' color='textSecondary'>
                                                                {notification.timestamp}
                                                            </Typography>
                                                        </Box>
                                                    }
                                                />
                                            </ListItem>
                                            {index < notifications.length - 1 && <Divider />}
                                        </Box>
                                    ))}
                                </List>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                {/* Quick Actions */}
                <Grid container spacing={3} sx={{ mt: 2 }}>
                    <Grid sx={{ xs: 12 }}>
                        <Card>
                            <CardContent>
                                <Typography variant='h6' sx={{ mb: 2, fontWeight: 'bold' }}>
                                    Thao tác nhanh
                                </Typography>
                                <Grid container spacing={2}>
                                    <Grid sx={{ xs: 12, sm: 4 }}>
                                        <Card
                                            sx={{
                                                cursor: 'pointer',
                                                '&:hover': { bgcolor: '#f5f5f5' },
                                                display: 'flex'
                                            }}
                                            onClick={() => navigate('/student-schedule')}
                                        >
                                            <CardContent sx={{ textAlign: 'center', py: 2 }}>
                                                <ScheduleIcon sx={{ fontSize: 30, color: '#1976d2', mb: 1 }} />
                                                <Typography variant='body2'>Xem lịch học đầy đủ</Typography>
                                            </CardContent>
                                        </Card>
                                    </Grid>
                                    <Grid sx={{ xs: 12, sm: 4 }}>
                                        <Card
                                            sx={{
                                                cursor: 'pointer',
                                                '&hover': { bgcolor: '#f5f5f5' },
                                                display: 'flex'
                                            }}
                                            onClick={() => navigate('/attendance-history')}
                                        >
                                            <CardContent sx={{ textAlign: 'center', py: 2 }}>
                                                <CheckIcon sx={{ fontSize: 30, color: '#388e3c', mb: 1 }} />
                                                <Typography variant='body2'>Lịch sử điểm danh</Typography>
                                            </CardContent>
                                        </Card>
                                    </Grid>
                                    <Grid sx={{ xs: 12, sm: 4 }}>
                                        <Card
                                            sx={{
                                                cursor: 'pointer',
                                                '&hover': { bgcolor: '#f5f5f5' },
                                                display: 'flex'
                                            }}
                                            onClick={() => navigate('/notifications')}
                                        >
                                            <CardContent sx={{ textAlign: 'center', py: 2 }}>
                                                <NotificationIcon sx={{ fontSize: 30, color: '#ff9800', mb: 1 }} />
                                                <Typography variant='body2'>Tất cả thông báo</Typography>
                                            </CardContent>
                                        </Card>
                                    </Grid>
                                </Grid>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            </Box>
        </LotusDashboardLayout>
    )
}

export default StudentDashboard
