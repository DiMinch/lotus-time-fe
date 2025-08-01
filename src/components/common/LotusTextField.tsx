import { TextField, type TextFieldProps } from '@mui/material'

const LotusTextField = (props: TextFieldProps) => {
    const { slotProps, sx, ...otherProps } = props

    return (
        <TextField
            variant='outlined'
            fullWidth
            {...otherProps}
            slotProps={{
                ...slotProps,
                input: {
                    ...slotProps?.input,
                    inputProps: {
                        spellCheck: false,
                        autoFocus: false,
                        ...(slotProps?.input as any)?.inputProps
                    }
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

export default LotusTextField
