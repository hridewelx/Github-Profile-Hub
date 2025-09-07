function Header() {

    const titleStyle = {
        textAlign: 'center',
        color: '#1a1a2e',
        fontSize: '2.5rem',
        marginBottom: '10px',
        fontWeight: 'bold'
    };

    const subtitleStyle = {
        textAlign: 'center',
        color: '#6c757d',
        fontSize: '1.2rem',
        marginBottom: '40px'
    };

    return (
        <header>
            <h1 style={titleStyle}>GitHub User Explorer</h1>
            <p style={subtitleStyle}>Discover random GitHub users</p>
        </header>
    );
}

export default Header;