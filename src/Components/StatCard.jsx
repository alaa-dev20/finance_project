
function StatCard({ title, amount, icon, color, percentage }) {
        return (
            <div className="stat-card">
                <div className="stat-header">
                    <span>{title}</span>
                    <div className={`stat-icon ${color}`}>
                        {icon}
                    </div>
                </div>
                    <h2>{amount}</h2>
                <p className="stat-percentage">
                    {percentage}
                </p>
            </div>
        );
}


export default StatCard;
