import { Button, type ButtonProps, CircularProgress } from '@mui/material'

interface LotusButtonProps extends ButtonProps {
    loading?: boolean
    loadingSize?: number
}

const LotusButton = (props: LotusButtonProps) => {
    const { loading = false, loadingSize = 20, sx, disabled, endIcon, children, ...otherProps } = props

    return (
        <Button
            fullWidth
            variant='contained'
            color='primary'
            {...otherProps}
            disabled={disabled || loading}
            endIcon={loading ? <CircularProgress color='inherit' size={loadingSize} /> : endIcon}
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
                },
                '&.Mui-disabled': {
                    backgroundColor: 'var(--primary-color)',
                    color: 'white',
                    opacity: 0.6
                },
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                ...sx
            }}
        >
            {children}
        </Button>
    )
}

export default LotusButton
