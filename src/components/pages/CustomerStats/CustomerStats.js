import { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, Typography } from 'antd';

const { Title, Text } = Typography;

const StatsPage = () => {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    axios.get('http://localhost:8000/customers/total/')
      .then(res => setTotal(res.data.total))
      .catch(err => console.error('API Error:', err));
  }, []);

  return (
    <div style={{ padding: '2rem',  minHeight: '100vh' }}>
      <Title level={2} style={{ marginBottom: '1.5rem', color: '#1f2937' }}>Customer Stats</Title>

      <Card
        title={<Text strong>Total Customers</Text>}
        bordered={true}
        style={{
          width: 300,
          borderRadius: '10px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
        }}
      >
        <Title level={2} style={{ margin: 0, color: '#1890ff' }}>{total}</Title>
      </Card>
    </div>
  );
};

export default StatsPage;







                                                                                                                                        

