import { Col, Row } from 'antd';
import HistoryTable from '../components/tables/HistoryTable';
import {
  useDailySaleQuery,
  useMonthlySaleQuery,
  useWeeklySaleQuery,
  useYearlySaleQuery,
} from '../redux/features/management/saleApi';

const SaleHistoryPage = () => {
  const { data: yearlyData, isFetching: isYearlyDataFetching } = useYearlySaleQuery(undefined);
  const { data: monthlyData, isFetching: isMonthlyDataFetching } = useMonthlySaleQuery(undefined);
  const { data: dailySale, isFetching: isDailySaleFetching } = useDailySaleQuery(undefined);
  const { data: weeklySale, isFetching: isWeeklySaleFetching } = useWeeklySaleQuery(undefined);

  return (
    <div className='fade-in'>
      <Row
        gutter={[16, 16]}
        style={{
          maxHeight: 'calc(100vh - 5rem)',
          overflow: 'auto',
          paddingRight: '0.5rem',
        }}
      >
        <Col xs={{ span: 24 }} lg={{ span: 12 }}>
          <div className='sales'>
            <h1
              style={{
                fontSize: '1.75rem',
                textAlign: 'center',
                marginBottom: '1rem',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontWeight: 700,
              }}
            >
              Yearly Sale
            </h1>
            <HistoryTable data={yearlyData} isFetching={isYearlyDataFetching} />
          </div>
        </Col>
        <Col xs={{ span: 24 }} lg={{ span: 12 }}>
          <div className='sales'>
            <h1
              style={{
                fontSize: '1.75rem',
                textAlign: 'center',
                marginBottom: '1rem',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontWeight: 700,
              }}
            >
              Monthly Sale
            </h1>
            <HistoryTable data={monthlyData} isFetching={isMonthlyDataFetching} />
          </div>
        </Col>
        <Col xs={{ span: 24 }} lg={{ span: 12 }}>
          <div className='sales'>
            <h1
              style={{
                fontSize: '1.75rem',
                textAlign: 'center',
                marginBottom: '1rem',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontWeight: 700,
              }}
            >
              Weekly Sale
            </h1>
            <HistoryTable data={weeklySale} isFetching={isWeeklySaleFetching} />
          </div>
        </Col>
        <Col xs={{ span: 24 }} lg={{ span: 12 }}>
          <div className='sales'>
            <h1
              style={{
                fontSize: '1.75rem',
                textAlign: 'center',
                marginBottom: '1rem',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontWeight: 700,
              }}
            >
              Daily Sale
            </h1>
            <HistoryTable data={dailySale} isFetching={isDailySaleFetching} />
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default SaleHistoryPage;
