import './Dashboard.css'

const AdminDashboard = () => {
  return (
    <div className="dashboard">
      <h1>Admin Dashboard</h1>
      <div className="dashboard-content">
        <div className="dashboard-card">
          <h2>Manage Users</h2>
          <p>View and manage user accounts.</p>
          <button className="btn-primary">Manage Users</button>
        </div>
        <div className="dashboard-card">
          <h2>Manage Products</h2>
          <p>Review and manage all products.</p>
          <button className="btn-primary">Manage Products</button>
        </div>
        <div className="dashboard-card">
          <h2>Manage Orders</h2>
          <p>View and manage all orders.</p>
          <button className="btn-primary">Manage Orders</button>
        </div>
        <div className="dashboard-card">
          <h2>Manage Categories</h2>
          <p>Create and manage product categories.</p>
          <button className="btn-primary">Manage Categories</button>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard

