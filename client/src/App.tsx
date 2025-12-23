import { RouterProvider } from 'react-router-dom';
import { router } from './routes/routes';
import { ConfigProvider } from 'antd';

const App = () => {
  return (
    <>
      <ConfigProvider
        theme={{
          token: {
            fontFamily: 'Nunito',
            colorPrimary: '#6366f1',
            colorSuccess: '#10b981',
            colorWarning: '#f59e0b',
            colorError: '#ef4444',
            colorInfo: '#6366f1',
            borderRadius: 12,
            wireframe: false,
          },
          components: {
            Button: {
              borderRadius: 8,
              fontWeight: 600,
              boxShadow: '0 2px 8px rgba(99, 102, 241, 0.15)',
            },
            Input: {
              borderRadius: 12,
              paddingBlock: 8,
              paddingInline: 12,
            },
            Modal: {
              borderRadius: 16,
            },
            Card: {
              borderRadius: 16,
              boxShadow: '0 4px 16px rgba(99, 102, 241, 0.1)',
            },
            Table: {
              borderRadius: 12,
            },
            Menu: {
              borderRadius: 8,
            },
          },
        }}
      >
        <RouterProvider router={router} />
      </ConfigProvider>
    </>
  );
};

export default App;
