import React from 'react';
import './App.css';

function App() {
  // Sample data
  const stats = [
    { title: 'Tổng Doanh Thu', value: '125.5M', change: '+12.5%', icon: '💰' },
    { title: 'Đơn Hàng', value: '1,234', change: '+8.2%', icon: '📦' },
    { title: 'Sản Phẩm', value: '456', change: '+5.1%', icon: '👕' },
    { title: 'Khách Hàng', value: '8,901', change: '+15.3%', icon: '👥' }
  ];

  const recentOrders = [
    { id: '#ORD001', customer: 'Nguyễn Văn A', product: 'Áo thun nam', amount: '450,000đ', status: 'Hoàn thành', date: '15/01/2024' },
    { id: '#ORD002', customer: 'Trần Thị B', product: 'Quần jean nữ', amount: '890,000đ', status: 'Đang giao', date: '15/01/2024' },
    { id: '#ORD003', customer: 'Lê Văn C', product: 'Áo khoác', amount: '1,200,000đ', status: 'Chờ xử lý', date: '14/01/2024' },
    { id: '#ORD004', customer: 'Phạm Thị D', product: 'Váy đầm', amount: '650,000đ', status: 'Hoàn thành', date: '14/01/2024' },
    { id: '#ORD005', customer: 'Hoàng Văn E', product: 'Áo sơ mi', amount: '550,000đ', status: 'Đang giao', date: '13/01/2024' }
  ];

  const topProducts = [
    { name: 'Áo thun nam cao cấp', sales: 234, revenue: '105.3M' },
    { name: 'Quần jean nữ', sales: 189, revenue: '168.2M' },
    { name: 'Áo khoác gió', sales: 156, revenue: '187.2M' },
    { name: 'Váy đầm công sở', sales: 142, revenue: '92.3M' }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'Hoàn thành': return '#10b981';
      case 'Đang giao': return '#3b82f6';
      case 'Chờ xử lý': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Dashboard Bán Hàng</h1>
          <div className="header-actions">
            <button className="btn-notification">🔔</button>
            <div className="user-profile">
              <div className="avatar">AD</div>
              <span>Admin</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Statistics Cards */}
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-content">
                <h3>{stat.title}</h3>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-change positive">{stat.change}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts and Tables Section */}
        <div className="dashboard-grid">
          {/* Sales Chart */}
          <div className="card chart-card">
            <h2>Doanh Thu Theo Tháng</h2>
            <div className="chart-container">
              <div className="chart-bars">
                {[65, 80, 75, 90, 85, 95, 100].map((height, index) => (
                  <div key={index} className="chart-bar-wrapper">
                    <div className="chart-bar" style={{ height: `${height}%` }}></div>
                    <span className="chart-label">{['T7', 'CN', 'T2', 'T3', 'T4', 'T5', 'T6'][index]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Top Products */}
          <div className="card products-card">
            <h2>Sản Phẩm Bán Chạy</h2>
            <div className="products-list">
              {topProducts.map((product, index) => (
                <div key={index} className="product-item">
                  <div className="product-info">
                    <div className="product-rank">#{index + 1}</div>
                    <div>
                      <div className="product-name">{product.name}</div>
                      <div className="product-stats">
                        <span>{product.sales} đơn</span>
                        <span>•</span>
                        <span>{product.revenue}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="card orders-card">
          <div className="card-header">
            <h2>Đơn Hàng Gần Đây</h2>
            <button className="btn-view-all">Xem tất cả →</button>
          </div>
          <div className="table-container">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Mã Đơn</th>
                  <th>Khách Hàng</th>
                  <th>Sản Phẩm</th>
                  <th>Giá</th>
                  <th>Trạng Thái</th>
                  <th>Ngày</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order, index) => (
                  <tr key={index}>
                    <td className="order-id">{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.product}</td>
                    <td className="order-amount">{order.amount}</td>
                    <td>
                      <span 
                        className="status-badge" 
                        style={{ backgroundColor: getStatusColor(order.status) + '20', color: getStatusColor(order.status) }}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td>{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
