import { useState, useEffect } from 'react'
import { useLotusSnackBarHook } from '../hooks/useLotusSnackBarHook'
import { Form, useLocation, useNavigate } from 'react-router-dom'
import { registerComplete } from '../api/auth'
import LotusTextField from '../components/common/LotusTextField'
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material'
import { Input } from 'postcss'
import LotusButton from '../components/common/LotusButton'
import LotusSnackBar from '../components/common/LotusSnackBar'

const Register2 = () => {
    const [name, setName] = useState('')
    const [role, setRole] = useState<'student' | 'teacher'>('student')
    const [classId, setClassId] = useState('')
    const [classes, setClasses] = useState<string[]>([])
    const [loading, setLoading] = useState(false)
    const { snackbar, showError, showSuccess, hideSnackBar, clearMessage } = useLotusSnackBarHook()
    const navigate = useNavigate()
    const location = useLocation()

    const token = new URLSearchParams(location.search).get('token')

    useEffect(() => {
        const fetchClasses = async () => {
            try {
                const response = await fetch('/api/classes')
                const data = await response.json()
                setClasses(data.classes || [])
            } catch (err) {
                showError('Không thể tải danh sách lớp học.')
            }
        }
        fetchClasses()
    }, [role])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!name || !role || (role === 'student' && !classId)) {
            showError('Vui lòng điền đầy đủ thông tin.')
            return
        }

        setLoading(true)
        try {
            if (!token) {
                showError('Thiếu token xác thực!')
                setLoading(false)
                return
            }
            const response = await registerComplete(token, { name, role, classId })
            showSuccess('Đăng ký thành công! Hãy đăng nhập để tiếp tục.')
            setTimeout(() => {
                navigate('/login')
            }, 2000)
        } catch (error: any) {
            showError(error.message || 'Đăng ký không thành công!')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='flex justify-center items-center h-screen bg-gradient-to-br from-[#e17294] via-[#f4d2dd] to-[#d7ffdf]'>
            <div className='bg-white p-8 rounded-xl shadow-xl w-96'>
                <h2
                    className='text-3xl font-[1000] text-center mb-6'
                    style={{
                        color: 'var(--primary-text-color)'
                    }}
                >
                    Hoàn Thành Đăng Ký
                </h2>
                <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
                    <LotusTextField
                        label='Họ và Tên'
                        value={name}
                        onChange={(e) => setName(e.currentTarget.value)}
                        required
                    />
                    <FormControl fullWidth>
                        <InputLabel>Loại người dùng</InputLabel>
                        <Select
                            label='Loại người dùng'
                            value={role}
                            onChange={(e: any) => {
                                const newRole = e.target.value as 'student' | 'teacher'
                                setRole(newRole)
                                if (newRole === 'teacher') {
                                    setClassId('')
                                }
                            }}
                            required
                        >
                            <MenuItem value='student'>Học sinh</MenuItem>
                            <MenuItem value='teacher'>Giáo viên</MenuItem>
                        </Select>
                    </FormControl>

                    {role === 'student' && (
                        <FormControl fullWidth>
                            <InputLabel>Lớp học</InputLabel>
                            <Select
                                label='Lớp học'
                                value={classId}
                                onChange={(e: any) => setClassId(e.target.value)}
                                required
                            >
                                {classes.map((className) => (
                                    <MenuItem key={className} value={className}>
                                        {className}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    )}

                    <LotusButton type='submit' loading={loading}>
                        Hoàn Thành
                    </LotusButton>
                </form>

                <LotusSnackBar
                    open={snackbar.open}
                    message={snackbar.message}
                    severity={snackbar.severity}
                    onClose={hideSnackBar}
                    onMessageClear={clearMessage}
                />
            </div>
        </div>
    )
}

export default Register2
