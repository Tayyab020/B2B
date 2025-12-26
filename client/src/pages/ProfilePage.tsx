import { Pencil, UserCircle } from '@phosphor-icons/react';
import { Button, Col, Flex, Row } from 'antd';
import userProPic from '../assets/User.png';
import Loader from '../components/Loader';
import { useGetSelfProfileQuery } from '../redux/features/authApi';
import { profileKeys } from '../constant/profile';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
  const { data, isLoading } = useGetSelfProfileQuery(undefined);

  if (isLoading) return <Loader />;

  return (
    <div className='fade-in'>
      <Flex vertical style={{ minHeight: 'calc(100vh - 10rem)' }}>
        <Flex justify='center' style={{ width: '100%', marginBottom: '2rem' }}>
          <div
            className='glass-card'
            style={{
              width: '250px',
              height: '250px',
              padding: '0.5rem',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img
              src={data?.data?.avatar || userProPic}
              alt='user'
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
            />
          </div>
        </Flex>

        <Flex justify='center' style={{ marginBottom: '2rem' }}>
          <Flex gap={16} wrap='wrap' justify='center'>
            <Link to='/edit-profile'>
              <Button
                type='primary'
                className='gradient-bg'
                style={{
                  borderRadius: '12px',
                  height: '44px',
                  padding: '0 1.5rem',
                  fontWeight: 600,
                  border: 'none',
                  boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
                }}
              >
                <Pencil size={18} weight="bold" />
                Edit Profile
              </Button>
            </Link>
            <Link to='/change-password'>
              <Button
                type='primary'
                className='gradient-bg'
                style={{
                  borderRadius: '12px',
                  height: '44px',
                  padding: '0 1.5rem',
                  fontWeight: 600,
                  border: 'none',
                  boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
                }}
              >
                <UserCircle size={18} weight="bold" />
                Change Password
              </Button>
            </Link>
          </Flex>
        </Flex>
        <Row>
          <Col xs={{ span: 24 }} lg={{ span: 4 }}></Col>
          <Col xs={{ span: 24 }} lg={{ span: 16 }}>
            <div
              className='glass-card'
              style={{
                maxWidth: '700px',
                padding: '2rem',
              }}
            >
              {profileKeys.map((key) => (
                <ProfileInfoItems keyName={key.keyName} value={data?.data[key.keyName]} />
              ))}
            </div>
          </Col>
          <Col xs={{ span: 24 }} lg={{ span: 4 }}></Col>
        </Row>
      </Flex>
    </div>
  );
};

export default ProfilePage;

const ProfileInfoItems = ({ keyName, value }: { keyName: string; value: string }) => {
  return (
    <Flex style={{ width: '100%', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid #e5e7eb' }} gap={24}>
      <h2
        style={{
          flex: 1,
          fontWeight: '700',
          textTransform: 'capitalize',
          color: '#1f2937',
          fontSize: '1.1rem',
        }}
      >
        {keyName}
      </h2>
      <h3
        style={{
          flex: 4,
          fontWeight: '500',
          color: '#4b5563',
          fontSize: '1rem',
        }}
      >
        {value}
      </h3>
    </Flex>
  );
};
