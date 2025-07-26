import { useState } from 'react'
import { TextField, Button, IconButton, CircularProgress, Snackbar, Alert } from '@mui/material'
import { Visibility, VisibilityOff } from '@mui/icons-material'
import { login } from '../api/auth'
import { Link } from 'react-router-dom'
import InputAdornment from '@mui/material/InputAdornment'

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [open, setOpen] = useState(false)

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail((e.target as HTMLInputElement).value)
    }

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword((e.target as HTMLInputElement).value)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError('')
        try {
            await login(email.trim(), password)
        } catch (error: any) {
            setError(error?.message || 'Đăng nhập không thành công!')
            setOpen(true)
        } finally {
            setLoading(false)
        }
    }

    const handleClickShowPassword = () => {
        setShowPassword(!showPassword)
    }

    const handleClose = (_event?: any | Event, reason?: string) => {
        if (reason === 'clickaway') return
        setOpen(false)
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
                    <TextField
                        label='Email'
                        variant='outlined'
                        fullWidth
                        value={email}
                        onChange={handleEmailChange}
                        slotProps={{
                            input: {
                                style: {
                                    spellcheck: 'false',
                                    autofocus: 'false'
                                }
                            }
                        }}
                        sx={{
                            '& label': {
                                color: 'var(--primary-text-color)'
                            },
                            '& label.Mui-focused': {
                                color: 'var(--primary-text-color)'
                            },
                            '& .MuiOutlinedInput-root': {
                                '& fieldset': {
                                    borderColor: 'var(--primary-color)' // viền mặc định
                                },
                                '&:hover fieldset': {
                                    borderColor: 'var(--primary-color-hover)' // viền hover
                                },
                                '&.Mui-focused fieldset': {
                                    borderColor: 'var(--primary-color)' // viền khi focus
                                }
                            },
                            input: {
                                color: 'var(--primary-text-color)'
                            }
                        }}
                    />
                    <TextField
                        label='Mật khẩu'
                        variant='outlined'
                        type={showPassword ? 'text' : 'password'}
                        fullWidth
                        value={password}
                        onChange={handlePasswordChange}
                        sx={{
                            '& label': {
                                color: 'var(--primary-text-color)'
                            },
                            '& label.Mui-focused': {
                                color: 'var(--primary-text-color)'
                            },
                            '& .MuiOutlinedInput-root': {
                                '&        fieldset': {
                                    borderColor: 'var(--primary-color)' // viền mặc định
                                },
                                '&:hover fieldset': {
                                    borderColor: 'var(--primary-color-hover)' // viền hover
                                },
                                '&.Mui-focused fieldset': {
                                    borderColor: 'var(--primary-color)' // viền khi focus
                                }
                            },
                            input: {
                                color: 'var(--primary-text-color)'
                            }
                        }}
                        slotProps={{
                            input: {
                                style: {
                                    spellcheck: 'false',
                                    autofocus: 'false'
                                },
                                endAdornment: (
                                    <InputAdornment position='end'>
                                        <IconButton
                                            onClick={handleClickShowPassword}
                                            aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                                            sx={{
                                                outline: 'none',
                                                boxShadow: 'none',
                                                border: 'none',
                                                '&:focus': {
                                                    outline: 'none',
                                                    boxShadow: 'none',
                                                    border: 'none'
                                                },
                                                '&:focus-visible': {
                                                    outline: 'none',
                                                    boxShadow: 'none',
                                                    border: 'none'
                                                }
                                            }}
                                        >
                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }
                        }}
                    />
                    <div className='flex justify-end text-sm'>
                        <Link to='/forgot-password' className='italic'>
                            Forgot password
                        </Link>
                    </div>
                    <Button
                        type='submit'
                        fullWidth
                        variant='contained'
                        color='primary'
                        sx={{
                            py: 1.5,
                            backgroundColor: 'var(--primary-color)',
                            color: 'white',
                            fontWeight: 'bold',
                            fontSize: '16px',
                            transition: 'background-color 0.3s',
                            '&:hover': {
                                backgroundColor: 'var(--primary-color-hover)'
                            },
                            '&:active': {
                                backgroundColor: 'var(--primary-color)'
                            },
                            '&:focus': {
                                outline: 'none',
                                boxShadow: 4,
                                border: 'none'
                            }
                        }}
                        disabled={loading}
                        endIcon={loading ? <CircularProgress color='inherit' size={20} /> : null}
                    >
                        Đăng Nhập
                    </Button>
                    <div className='text-center mt-4'>
                        <span className='text-gray-600'>Chưa có tài khoản? </span>
                        <Link to='/register'>Đăng ký</Link>
                    </div>
                </form>
            </div>

            <Snackbar
                open={open}
                autoHideDuration={4000}
                onClose={handleClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                slotProps={{
                    transition: {
                        onExited: () => setError('')
                    }
                }}
            >
                <Alert
                    onClose={handleClose}
                    severity='error'
                    variant='filled'
                    sx={{ width: '100%', fontWeight: 'bold', fontSize: '16px' }}
                >
                    {error}
                </Alert>
            </Snackbar>
        </div>
    )
}

export default Login
