function Header({ title }) {
    return (
        <div className="header">
            <h2>{title}</h2>

            <div className="header-right">
                <input className="search" placeholder="Search tickets..." />
                <div className="profile">A</div>
            </div>
        </div>
    );
}

export default Header;
