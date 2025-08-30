import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/admin/gallery");
    navigate("/admin/teacher");
    navigate("/admin/blogs");
  };

  return(
    <>
    <main className="admin-dashboard">
                <div className="dashboard-container">
                    <h2>School Management Dashboard</h2>
                    <img src="/img/adminimg.jpg" alt="admin" className="welcome-img" />
                    <p className="welcome-text">Welcome to My Dashboard, Nil Patel</p>

                    <div className="dashboard-stats">
                        <div className="dashboard-card" onClick={handleClick}>
                            <div className="card-value">9</div>
                            <div className="card-label">Gallery Image</div>
                        </div>
                        <div className="dashboard-card" onClick={handleClick}>
                            <div className="card-value">9</div>
                            <div className="card-label">Teacher</div>
                        </div>
                        <div className="dashboard-card" onClick={handleClick}>
                            <div className="card-value">5</div>
                            <div className="card-label">Blogs</div>
                        </div>
                    </div>
                </div>
            </main>
    </>
  )
}

export default AdminDashboard;
