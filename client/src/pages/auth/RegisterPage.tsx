import { SpinnerIcon } from '@phosphor-icons/react';
import { Button, Flex } from 'antd';
import { FieldValues, useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import toastMessage from '../../lib/toastMessage';
import { useRegisterMutation } from '../../redux/features/authApi';
import { useAppDispatch } from '../../redux/hooks';
import { loginUser } from '../../redux/services/authSlice';
import decodeToken from '../../utils/decodeToken';

const RegisterPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [userRegistration, { isLoading }] = useRegisterMutation();
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data: FieldValues) => {
    try {
      const res = await userRegistration(data).unwrap();

      if (data.password !== data.confirmPassword) {
        toastMessage({ icon: 'error', text: 'Password and confirm password must be same!' });
        return;
      }
      if (res.statusCode === 201) {
        const user = decodeToken(res.data.token);
        dispatch(loginUser({ token: res.data.token, user }));
        navigate('/');
        console.log(res);
        toastMessage({ icon: 'success', text: res.message });
      }
    } catch (error: any) {
      const errMsg =
        error?.data?.errors?.[Object.keys(error?.data?.errors)[0]] || error.data.message;
      toastMessage({ icon: 'error', text: errMsg });
    }
  };

  return (
    <Flex
      justify='center'
      align='center'
      style={{
        height: '100vh',
        background: 'linear-gradient(135deg, #e0e7ff 0%, #f3f4f6 50%, #ede9fe 100%)',
        position: 'relative',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 50%, rgba(99, 102, 241, 0.1), transparent 50%), radial-gradient(circle at 80% 80%, rgba(139, 92, 246, 0.1), transparent 50%)',
        }}
      />
      <Flex
        vertical
        className='glass-card fade-in'
        style={{
          width: '420px',
          maxWidth: '90%',
          padding: '3rem',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <h1
          style={{
            marginBottom: '2rem',
            textAlign: 'center',
            textTransform: 'uppercase',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontSize: '2rem',
            fontWeight: 700,
            letterSpacing: '2px',
          }}
        >
          Register
        </h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            type='text'
            {...register('name', { required: true })}
            placeholder='Your Name*'
            className={`input-field ${errors['name'] ? 'input-field-error' : ''}`}
          />
          <input
            type='text'
            {...register('email', { required: true })}
            placeholder='Your Email*'
            className={`input-field ${errors['email'] ? 'input-field-error' : ''}`}
          />
          <input
            type='password'
            placeholder='Your Password*'
            {...register('password', { required: true })}
            className={`input-field ${errors['password'] ? 'input-field-error' : ''}`}
          />
          <input
            type='password'
            placeholder='Confirm Password*'
            {...register('confirmPassword', { required: true })}
            className={`input-field ${errors['confirmPassword'] ? 'input-field-error' : ''}`}
          />
          <Flex justify='center' style={{ marginTop: '1.5rem' }}>
            <Button
              htmlType='submit'
              type='primary'
              disabled={isLoading}
              className='gradient-bg'
              style={{
                textTransform: 'uppercase',
                fontWeight: 'bold',
                width: '100%',
                height: '44px',
                borderRadius: '12px',
                border: 'none',
                fontSize: '1rem',
                boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
              }}
            >
              {isLoading && <SpinnerIcon className='spin' weight='bold' />}
              Register
            </Button>
          </Flex>
        </form>
        <p style={{ marginTop: '1.5rem', textAlign: 'center', color: '#1f2937' }}>
          Already have an account?{' '}
          <Link
            to='/login'
            style={{
              color: '#6366f1',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Login Here
          </Link>
        </p>
      </Flex>
    </Flex>
  );
};

export default RegisterPage;
