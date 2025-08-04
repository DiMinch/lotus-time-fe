import { useState } from 'react'
import { login } from '../api/auth'
import { Link, useNavigate } from 'react-router-dom'
import LotusPasswordField from '../components/common/LotusPasswordField'
import LotusTextField from '../components/common/LotusTextField'
import LotusButton from '../components/common/LotusButton'
import LotusSnackBar from '../components/common/LotusSnackBar'

import { useLotusSnackBarHook } from '../hooks/useLotusSnackBarHook'

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [open, setOpen] = useState(false)
    const navigate = useNavigate()

    const { snackbar, showError, showSuccess, hideSnackBar, clearMessage } = useLotusSnackBarHook()

    const validate = () => {
        if (!email || !password) return 'Vui lòng điền đầy đủ thông tin.'
        if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) return 'Email không hợp lệ.'
        return ''
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const validationError = validate()
        if (validationError) {
            showError(validationError)
            setLoading(false)
            return
        }
        setLoading(true)
        try {
            await login(email.trim(), password)
            showSuccess('Đăng nhập thành công!')
            setTimeout(() => {
                navigate('/dashboard')
            }, 2000)
        } catch (error: any) {
            showError(error?.message || 'Đăng nhập không thành công!')
            setOpen(true)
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
                    Đăng Nhập
                </h2>
                <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
                    <LotusTextField
                        label='Email'
                        value={email}
                        onChange={(e) => setEmail(e.currentTarget.value)}
                        required
                    />
                    <LotusPasswordField
                        label='Mật khẩu'
                        value={password}
                        onChange={(e) => setPassword(e.currentTarget.value)}
                        required
                    />
                    <div className='flex justify-end text-sm'>
                        <Link to='/forgot-password' className='italic'>
                            Forgot password
                        </Link>
                    </div>
                    <LotusButton type='submit' loading={loading}>
                        Đăng Nhập
                    </LotusButton>
                    <div className='text-center mt-4'>
                        <span className='text-gray-600'>Chưa có tài khoản? </span>
                        <Link to='/register'>Đăng ký</Link>
                    </div>
                </form>
            </div>

            <LotusSnackBar
                open={snackbar.open}
                message={snackbar.message}
                severity={snackbar.severity}
                onClose={hideSnackBar}
                onMessageClear={clearMessage}
            />
        </div>
    )
}

export default Login
