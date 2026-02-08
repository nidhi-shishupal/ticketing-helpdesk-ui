import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatsCard from "../components/StatsCard";

function Dashboard() {
    return (
        <div className="layout">
            <Sidebar />

            <div className="content">
                <Header title="Dashboard" />

                <div>
                    <StatsCard title="Open Tickets" value="24" />
                    <StatsCard title="In Progress" value="12" />
                    <StatsCard title="Closed" value="18" />
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
