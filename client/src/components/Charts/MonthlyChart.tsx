import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useMonthlySaleQuery } from '../../redux/features/management/saleApi';
import { months } from '../../utils/generateDate';
import { Flex } from 'antd';
import Loader from '../Loader';

const MonthlyChart = () => {
  const { data: monthlyData, isLoading } = useMonthlySaleQuery(undefined);

  if (isLoading)
    return (
      <Flex>
        <Loader />
      </Flex>
    );

  const data = monthlyData?.data.map(
    (item: { month: number; year: number; totalRevenue: number }) => ({
      name: `${months[item.month - 1]}, ${item.year}`,
      revenue: item.totalRevenue,
    })
  );

  return (
    <ResponsiveContainer width='100%' height={300}>
      <BarChart data={data}>
        <defs>
          <linearGradient id='colorBar' x1='0' y1='0' x2='0' y2='1'>
            <stop offset='5%' stopColor='#6366f1' stopOpacity={1} />
            <stop offset='95%' stopColor='#8b5cf6' stopOpacity={1} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray='3 3' stroke='rgba(99, 102, 241, 0.2)' />
        <XAxis dataKey='name' stroke='#6366f1' />
        <YAxis stroke='#6366f1' />
        <Tooltip
          contentStyle={{
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(99, 102, 241, 0.2)',
            borderRadius: '8px',
          }}
        />
        <Legend />
        <Bar dataKey='revenue' fill='url(#colorBar)' radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default MonthlyChart;
