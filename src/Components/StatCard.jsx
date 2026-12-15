import './StatCard.css';

function StatCard({ title, amount, icon, color, percentage }) {
    return (
        <div className={`stat-card ${color || ''}`}>
            <div className="stat-header">
                <span className="stat-title">{title}</span>

                <div className={`stat-icon ${color || ''}`}>
                    {icon}
                </div>
            </div>

            <h2 className="stat-amount">{amount}</h2>

            <p className="stat-percentage">
                {percentage}
            </p>
        </div>
    );
}

export default StatCard;
