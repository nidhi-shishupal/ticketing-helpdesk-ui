import tickets from "../data/tickets";

function TicketTable() {
    return (
        <div className="table-wrapper">
            <table className="ticket-table">
                <thead>
                    <tr>
                        <th>Ticket ID</th>
                        <th>Subject</th>
                        <th>Priority</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {tickets.map((ticket) => (
                        <tr key={ticket.id}>
                            <td>{ticket.id}</td>
                            <td>{ticket.subject}</td>
                            <td>
                                <span className={`priority ${ticket.priority.toLowerCase()}`}>
                                    {ticket.priority}
                                </span>
                            </td>
                            <td>
                                <span className={`status ${ticket.status.toLowerCase()}`}>
                                    {ticket.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TicketTable;
