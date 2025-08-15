import { useState, useEffect } from 'preact/hooks'
import { useNavigate } from 'react-router-dom'
import { Grid, Box } from '@mui/material'
import {
    People as PeopleIcon,
    School as SchoolIcon,
    Schedule as ScheduleIcon,
    AttachMoney as MoneyIcon,
    Notifications as NotificationsIcon,
    Add as AddIcon
} from '@mui/icons-material'
import { LotusActivityList } from '../components/dashboard/LotusActivityList'
import { LotusStatCard } from '../components/dashboard/LotusStatCard'
import { LotusDashboardLayout } from '../components/dashboard/LotusDashboardLayout'
import { LotusDashboardHeader } from '../components/dashboard/LotusDashboardHeader'
import { LotusScheduleTable } from '../components/dashboard/LotusScheduleTable'
import { LotusQuickActionGrid } from '../components/dashboard/LotusQuickActionGrid'
import { useLotusSnackBarHook } from '../hooks/useLotusSnackBarHook'

interface DashboardStats {
    totalUsers: number
    totalClasses: number
    totalTeachers: number
    totalStudents: number
    pendingApprovals: number
    todaySchedules: number
}

const AdminDashboard: React.FC = () => {
    const [stats, setStats] = useState<DashboardStats>({
        totalUsers: 0,
        totalClasses: 0,
        totalTeachers: 0,
        totalStudents: 0,
        pendingApprovals: 0,
        todaySchedules: 0
    })
    const [loading, setLoading] = useState(true)

    const navigate = useNavigate()
    const { showError } = useLotusSnackBarHook()

    useEffect(() => {
        fetchDashboardData()
    }, [])

    const fetchDashboardData = async () => {
        try {
            setLoading(true)
            //Mock Data - replace with actual API calls
            setStats({
                totalUsers: 1500,
                totalClasses: 50,
                totalTeachers: 100,
                totalStudents: 1400,
                pendingApprovals: 5,
                todaySchedules: 20
            })
        } catch (error: any) {
            showError(error?.message || 'Không thể tải dữ liệu dashboard.')
        } finally {
            setLoading(false)
        }
    }

    const statsData = [
        {
            icon: <PeopleIcon />,
            value: stats.totalUsers,
            label: 'Tổng người dùng',
            iconColor: '#1976d2'
        },
        {
            icon: <SchoolIcon />,
            value: stats.totalClasses,
            label: 'Tổng lớp học',
            iconColor: '#388e3c'
        },
        {
            icon: <PeopleIcon />,
            value: stats.totalTeachers,
            label: 'Tổng giáo viên',
            iconColor: '#f57c00'
        },
        {
            icon: <PeopleIcon />,
            value: stats.totalStudents,
            label: 'Tổng học sinh',
            iconColor: '#7b1fa2'
        },
        {
            icon: <NotificationsIcon />,
            value: stats.pendingApprovals,
            label: 'Chờ phê duyệt',
            iconColor: '#d32f2f'
        },
        {
            icon: <ScheduleIcon />,
            value: stats.todaySchedules,
            label: 'Lịch hôm nay',
            iconColor: '#0288d1'
        }
    ]

    const quickActions = [
        {
            icon: <AddIcon />,
            label: 'Quản lí người dùng',
            onClick: () => navigate('/user-management')
        },
        {
            icon: <AddIcon />,
            label: 'Quản lí lớp học',
            onClick: () => navigate('/class-management')
        },
        {
            icon: <AddIcon />,
            label: 'Quản lí lịch học',
            onClick: () => navigate('/schedule-management')
        },
        {
            icon: <MoneyIcon />,
            label: 'Báo cáo lương',
            onClick: () => navigate('/salary-report')
        }
    ]

    // Recent activities data
    const recentActivities = [
        {
            id: '1',
            icon: <PeopleIcon color='primary' />,
            description: 'Nguyễn Văn A đăng ký tài khoản giáo viên',
            timestamp: '2 phút trước'
        },
        {
            id: '2',
            icon: <SchoolIcon color='success' />,
            description: 'Tạo lớp Intermediate B2 mới',
            timestamp: '1 giờ trước'
        },
        {
            id: '3',
            icon: <ScheduleIcon color='warning' />,
            description: 'Thay đổi lịch lớp Beginner A1',
            timestamp: '3 giờ trước'
        }
    ]

    // Upcoming schedules data
    const upcomingSchedules = [
        {
            id: '1',
            className: 'L05',
            teacher: 'Cô Mai',
            room: 'Room 1',
            time: '14:00 - 15:30',
            type: 'main' as const
        },
        {
            id: '2',
            className: 'L26',
            teacher: 'Thầy Nam',
            room: 'Room 1',
            time: '16:00 - 17:30',
            type: 'main' as const
        },
        {
            id: '3',
            className: 'L01',
            teacher: 'Ms. Sarah',
            room: 'Room 4',
            time: '18:00 - 19:30',
            type: 'ta' as const
        }
    ]

    return (
        <LotusDashboardLayout>
            <LotusDashboardHeader title='Admin Dashboard' />
            <Box sx={{ p: 3 }}>
                {/*Stats Cards*/}
                <Grid container spacing={3} sx={{ mb: 4 }}>
                    {statsData.map((stat, index) => (
                        <Grid size={{ xs: 12, sm: 6, md: 2 }} key={index}>
                            <LotusStatCard {...stat} />
                        </Grid>
                    ))}
                </Grid>

                {/*Quick Actions*/}
                <LotusQuickActionGrid title='Thao tác nhanh' actions={quickActions} />

                <Grid container spacing={3}>
                    {/*Recent Activities*/}
                    <Grid size={4}>
                        <LotusActivityList title='Hoạt động gần đây' activities={recentActivities} />
                    </Grid>

                    {/*Upcoming Schedules*/}
                    <Grid size='grow'>
                        <LotusScheduleTable title='Lịch học hôm nay' schedules={upcomingSchedules} />
                    </Grid>
                </Grid>
            </Box>
        </LotusDashboardLayout>
    )
}

export default AdminDashboard
