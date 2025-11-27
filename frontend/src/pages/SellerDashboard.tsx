import './Dashboard.css'

const SellerDashboard = () => {
  return (
    <div className="dashboard">
      <h1>Seller Dashboard</h1>
      <div className="dashboard-content">
        <div className="dashboard-card">
          <h2>Manage Products</h2>
          <p>Create, edit, and manage your product listings.</p>
          <button className="btn-primary">Manage Products</button>
        </div>
        <div className="dashboard-card">
          <h2>Orders</h2>
          <p>View and manage customer orders.</p>
          <button className="btn-primary">View Orders</button>
        </div>
        <div className="dashboard-card">
          <h2>Analytics</h2>
          <p>View your sales and performance metrics.</p>
          <button className="btn-primary">View Analytics</button>
        </div>
      </div>
    </div>
  )
}

export default SellerDashboard

