import "./DashboardCard.css";

function DashboardCard() {
  return (
    <div className="dashboard-card">

      {/* Top */}
      <div className="dashboard-header">

        <div className="dashboard-brand">

          <div className="dashboard-student">
            👨‍🎓
          </div>

          <strong>
            CampusFix
          </strong>

        </div>

        <div className="dashboard-notification">
          🔔
        </div>

      </div>


      {/* Welcome */}
      <div className="dashboard-welcome">

        <p>
          Good morning 👋
        </p>

        <h3>
          Campus Overview
        </h3>

      </div>


      {/* Statistics */}
      <div className="dashboard-stats">

        {/* Total Issues */}
        <div className="dashboard-stat">

          <div className="stat-icon orange">
            📋
          </div>

          <span>
            Total Issues
          </span>

          <strong>
            128
          </strong>

        </div>


        {/* In Progress */}
        <div className="dashboard-stat">

          <div className="stat-icon blue">
            ⚙️
          </div>

          <span>
            In Progress
          </span>

          <strong>
            27
          </strong>

        </div>

      </div>


      {/* Recent Issues */}
      <div className="recent-issues">

        <div className="recent-header">

          <strong>
            Recent Issues
          </strong>

          <span>
            View all
          </span>

        </div>


        {/* Issue 1 */}
        <div className="issue-row">

          <div className="issue-icon">
            💡
          </div>

          <div className="issue-details">

            <strong>
              Classroom light
            </strong>

            <span>
              Block A • Room 204
            </span>

          </div>

          <div className="issue-status active">
            Active
          </div>

        </div>


        {/* Issue 2 */}
        <div className="issue-row">

          <div className="issue-icon">
            📶
          </div>

          <div className="issue-details">

            <strong>
              Wi-Fi problem
            </strong>

            <span>
              Library • Floor 2
            </span>

          </div>

          <div className="issue-status solved">
            Solved
          </div>

        </div>

      </div>

    </div>
  );
}

export default DashboardCard;