import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import TicketTable from "../components/TicketTable";

function Tickets() {
    return (
        <div className="layout">
            <Sidebar />
            <div className="content">
                <Header title="Tickets" />
                <TicketTable />
            </div>
        </div>
    );
}

export default Tickets;
