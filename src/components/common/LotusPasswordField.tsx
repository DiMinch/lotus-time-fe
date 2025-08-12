import { useState } from 'react'
import { TextField, type TextFieldProps, IconButton, InputAdornment } from '@mui/material'
import { Visibility, VisibilityOff } from '@mui/icons-material'

interface LotusPasswordFieldProps extends Omit<TextFieldProps, 'type'> {
    showPasswordLabel?: string
    hidePasswordLabel?: string
}

const LotusPasswordField = (props: LotusPasswordFieldProps) => {
    const {
        slotProps,
        sx,
        showPasswordLabel = 'Hiện mật khẩu',
        hidePasswordLabel = 'Ẩn mật khẩu',
        ...otherProps
    } = props

    const [showPassword, setShowPassword] = useState(false)

    const handleClickShowPassword = () => {
        setShowPassword((prev) => !prev)
    }

    return (
        <TextField
            variant='outlined'
            fullWidth
            type={showPassword ? 'text' : 'password'}
            {...otherProps}
            slotProps={{
                ...slotProps,
                input: {
                    ...slotProps?.input,
                    inputProps: {
                        spellCheck: false,
                        autoFocus: false,
                        ...(slotProps?.input as any)?.inputProps
                    },
                    endAdornment: (
                        <InputAdornment position='end'>
                            <IconButton
                                onClick={handleClickShowPassword}
                                aria-label={showPassword ? hidePasswordLabel : showPasswordLabel}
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
                } as any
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
                },
                ...sx
            }}
        />
    )
}

export default LotusPasswordField
