import { Col, Row } from "antd";
import MonthlyChart from "../components/Charts/MonthlyChart";
import Loader from "../components/Loader";
import { useCountProductsQuery } from "../redux/features/management/productApi";
import { useYearlySaleQuery } from "../redux/features/management/saleApi";
import DailyChart from "../components/Charts/DailyChart";
import formatCurrency from "../utils/formatCurrency";

const Dashboard = () => {
  const { data: products, isLoading } = useCountProductsQuery(undefined);
  const { data: yearlyData, isLoading: isLoading1 } =
    useYearlySaleQuery(undefined);

  if (isLoading && isLoading1) return <Loader />;
  else
    return (
      <div className="fade-in">
        <Row gutter={[16, 16]} style={{ marginBottom: "2rem" }}>
          <Col xs={{ span: 24 }} lg={{ span: 8 }}>
            <div className="number-card hover-lift">
              <h3>Total Stock</h3>
              <h1>{products?.data?.totalQuantity || 0}</h1>
            </div>
          </Col>
          <Col xs={{ span: 24 }} lg={{ span: 8 }}>
            <div className="number-card hover-lift">
              <h3>Total Item Sell</h3>
              <h1>
                {yearlyData?.data.reduce(
                  (acc: number, cur: { totalQuantity: number }) =>
                    (acc += cur.totalQuantity),
                  0
                )}
              </h1>
            </div>
          </Col>
          <Col xs={{ span: 24 }} lg={{ span: 8 }}>
            <div className="number-card hover-lift">
              <h3>Total Revenue</h3>
              <h1>
                {formatCurrency(
                  yearlyData?.data.reduce(
                    (acc: number, cur: { totalRevenue: number }) =>
                      (acc += cur.totalRevenue),
                    0
                  )
                )}
              </h1>
            </div>
          </Col>
        </Row>
        <div
          className="glass-card"
          style={{ marginBottom: "1.5rem", padding: "1.5rem" }}
        >
          <h1
            style={{
              textAlign: "center",
              marginBottom: "1.5rem",
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              fontSize: "1.75rem",
              fontWeight: 700,
            }}
          >
            Daily Sale and Revenue
          </h1>
          <DailyChart />
        </div>
        <div className="glass-card" style={{ padding: "1.5rem" }}>
          <h1
            style={{
              textAlign: "center",
              marginBottom: "1.5rem",
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              fontSize: "1.75rem",
              fontWeight: 700,
            }}
          >
            Monthly Revenue
          </h1>
          <MonthlyChart />
        </div>
      </div>
    );
};

export default Dashboard;
