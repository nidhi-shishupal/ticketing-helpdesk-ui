function StatsCard({ title, value }) {
    return (
        <div className="stats-card">
            <p>{title}</p>
            <h1>{value}</h1>
            <span>Last 30 days</span>
        </div>
    );
}

export default StatsCard;
