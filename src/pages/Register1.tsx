import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerEmail } from '../api/auth'
import LotusTextField from '../components/common/LotusTextField'
import LotusPasswordField from '../components/common/LotusPasswordField'
import LotusButton from '../components/common/LotusButton'
import LotusSnackBar from '../components/common/LotusSnackBar'

import { useLotusSnackBarHook } from '../hooks/useLotusSnackBarHook'

const Register1 = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const navigate = useNavigate()

    const { snackbar, showError, showSuccess, hideSnackBar, clearMessage } = useLotusSnackBarHook()

    const validate = () => {
        if (!email || !password || !confirmPassword) return 'Vui lòng điền đầy đủ thông tin.'
        if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) return 'Email không hợp lệ.'
        if (password !== confirmPassword) return 'Mật khẩu không khớp.'
        if (password.length < 6) return 'Mật khẩu phải có ít nhất 6 ký tự.'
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
            await registerEmail(email.trim(), password, confirmPassword)
            setSuccess(true)
            showSuccess('Đăng ký thành công! Hãy kiểm tra mail.')
            setTimeout(() => {
                navigate('/login')
            }, 2000)
        } catch (error: any) {
            showError(error?.message || 'Đăng ký không thành công!')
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
                    Đăng Ký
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
                    <LotusPasswordField
                        label='Xác nhận mật khẩu'
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.currentTarget.value)}
                        required
                    />
                    <LotusButton type='submit' loading={loading}>
                        {loading ? 'Đang đăng ký...' : 'Đăng Ký'}
                    </LotusButton>
                    <div className='text-center mt-4'>
                        <span className='text-gray-600'>Đã có tài khoản? </span>
                        <Link to='/login'>Đăng nhập</Link>
                    </div>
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
export default Register1
