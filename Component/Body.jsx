import useFetchProfiles from './useFetchProfiles';

function Body() {
    
    // Styles

    const mainContentStyle = {
        padding: '20px'
    };

    const modeSelectorStyle = {
        textAlign: 'center',
        marginBottom: '30px',
        padding: '20px',
        backgroundColor: '#ffffff',
        borderRadius: '10px',
        boxShadow: '0 4px 6px rgba(26, 26, 46, 0.1)',
        border: '1px solid rgba(26, 26, 46, 0.1)'
    };

    const modeSelectorTitleStyle = {
        marginBottom: '20px',
        color: '#1a1a2e',
        fontSize: '1.5rem'
    };

    const modeButtonsStyle = {
        display: 'flex',
        justifyContent: 'center',
        gap: '15px',
        flexWrap: 'wrap'
    };

    const modeBtnStyle = {
        backgroundColor: '#f8f9fa',
        color: '#1a1a2e',
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: 'transparent',
        padding: '12px 24px',
        borderRadius: '8px',
        fontSize: '1rem',
        fontWeight: '500',
        cursor: 'pointer',
        transition: 'all 0.3s ease'
    };

    const activeModeBtnStyle = {
        ...modeBtnStyle,
        backgroundColor: '#e94560',
        color: 'white',
        borderColor: '#e94560'
    };

    const searchOptionsStyle = {
        marginBottom: '30px'
    };

    const profileCountStyle = {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '1rem',
        flexWrap: 'wrap',
        marginBottom: '20px',
        padding: '20px',
        backgroundColor: '#ffffff',
        borderRadius: '10px',
        boxShadow: '0 4px 6px rgba(26, 26, 46, 0.1)',
        border: '1px solid rgba(26, 26, 46, 0.1)'
    };

    const labelStyle = {
        fontWeight: '500',
        color: '#1a1a2e',
        minWidth: '120px'
    };

    const inputStyle = {
        padding: '12px 15px',
        borderRadius: '8px',
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: '#e9ecef',
        fontSize: '1rem',
        width: '250px',
        outline: 'none',
        transition: 'border-color 0.3s ease'
    };

    const fetchBtnStyle = {
        backgroundColor: '#e94560',
        color: 'white',
        border: 'none',
        padding: '12px 24px',
        borderRadius: '8px',
        fontSize: '1rem',
        fontWeight: '500',
        cursor: 'pointer',
        transition: 'all 0.3s ease'
    };

    const disabledBtnStyle = {
        ...fetchBtnStyle,
        backgroundColor: '#adb5bd',
        cursor: 'not-allowed'
    };

    const loaderStyle = {
        textAlign: 'center',
        padding: '40px',
        fontSize: '1.2rem',
        color: '#1a1a2e',
        backgroundColor: '#ffffff',
        borderRadius: '10px',
        boxShadow: '0 4px 6px rgba(26, 26, 46, 0.1)'
    };

    const errorMessageStyle = {
        textAlign: 'center',
        padding: '20px',
        backgroundColor: '#f8d7da',
        border: '1px solid #f5c6cb',
        borderRadius: '10px',
        margin: '20px 0'
    };

    const errorTextStyle = {
        color: '#dc3545',
        marginBottom: '15px',
        fontWeight: '500'
    };

    const retryBtnStyle = {
        backgroundColor: '#dc3545',
        color: 'white',
        border: 'none',
        padding: '10px 20px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: '500',
        transition: 'background-color 0.3s ease'
    };

    const profileContainerStyle = {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gap: '20px',
        marginTop: '20px'
    };

    const profileCardStyle = {
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 6px rgba(26, 26, 46, 0.1)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '25px',
        border: '1px solid rgba(26, 26, 46, 0.1)',
        minWidth: '280px',
        maxWidth: '300px'
    };

    const avatarStyle = {
        width: '120px',
        height: '120px',
        borderRadius: '50%',
        objectFit: 'cover',
        marginBottom: '15px',
        border: '3px solid #e94560'
    };

    const profileInfoStyle = {
        textAlign: 'center',
        width: '100%'
    };

    const profileNameStyle = {
        marginBottom: '8px',
        color: '#1a1a2e',
        fontSize: '1.3rem'
    };

    const nameStyle = {
        color: '#6c757d',
        fontWeight: '500',
        marginBottom: '8px'
    };

    const bioStyle = {
        color: '#6c757d',
        fontSize: '0.9rem',
        marginBottom: '15px',
        lineHeight: '1.4'
    };

    const statsStyle = {
        display: 'flex',
        justifyContent: 'center',
        gap: '15px',
        marginBottom: '15px',
        fontSize: '0.9rem',
        color: '#6c757d'
    };

    const statSpanStyle = {
        backgroundColor: '#16213e',
        color: 'white',
        padding: '4px 8px',
        borderRadius: '4px'
    };

    const profileLinkStyle = {
        display: 'inline-block',
        backgroundColor: '#e94560',
        color: 'white',
        textDecoration: 'none',
        padding: '10px 20px',
        borderRadius: '6px',
        fontWeight: '500',
        transition: 'background-color 0.3s ease'
    };

    const noResultsStyle = {
        textAlign: 'center',
        padding: '40px',
        color: '#6c757d',
        fontSize: '1.1rem',
        backgroundColor: '#ffffff',
        borderRadius: '10px',
        boxShadow: '0 4px 6px rgba(26, 26, 46, 0.1)'
    };

    const { profiles,
        count,
        userName,
        loading,
        error,
        mode,
        setUserName,
        setCount,
        fetchMultipleProfiles,
        fetchIndividualProfile,
        handleModeChange } = useFetchProfiles();

    return (
        <main style={mainContentStyle}>
            <div style={modeSelectorStyle}>
                <h2 style={modeSelectorTitleStyle}>Choose Search Mode</h2>
                <div style={modeButtonsStyle}>
                    <button 
                        style={mode === 'multi' ? activeModeBtnStyle : modeBtnStyle}
                        onClick={() => handleModeChange('multi')}
                    >
                        Multiple Users
                    </button>
                    <button 
                        style={mode === 'single' ? activeModeBtnStyle : modeBtnStyle}
                        onClick={() => handleModeChange('single')}
                    >
                        Individual User
                    </button>
                </div>
            </div>

            <div style={searchOptionsStyle}>
                {mode === 'multi' ? (
                    <div style={profileCountStyle}>
                        <label htmlFor="count-input" style={labelStyle}>Number of profiles:</label>
                        <input
                            type="number"
                            placeholder="Enter number between 1 and 100"
                            value={count}
                            onChange={(e) => {
                                let value = e.target.value;
                                if (value === "") {
                                    setCount("");
                                } else {
                                    value = Math.ceil(Number(value));
                                    if (value < 1) {
                                        value = 1;
                                    } else if (value > 100) {
                                        value = 100;
                                    }
                                    setCount(value);
                                }
                            }}
                            style={inputStyle}
                        />

                        <button 
                            onClick={() => fetchMultipleProfiles(count)}
                            disabled={loading}
                            style={loading ? disabledBtnStyle : fetchBtnStyle}
                        >
                            Get Profiles
                        </button>
                    </div>
                ) : (
                    <div style={profileCountStyle}>
                        <label htmlFor="username-input" style={labelStyle}>GitHub Username:</label>
                        <input 
                            id="username-input"
                            type="text" 
                            placeholder='Enter GitHub Username' 
                            value={userName} 
                            onChange={(e) => setUserName(e.target.value)} 
                            style={inputStyle}
                        />
                        <button 
                            onClick={() => fetchIndividualProfile(userName)}
                            disabled={loading || !userName.trim()}
                            style={loading || !userName.trim() ? disabledBtnStyle : fetchBtnStyle}
                        >
                            Get Profile
                        </button>
                    </div>
                )}
            </div>

            {loading && <div style={loaderStyle}>Loading...</div>}
            
            {error && (
                <div style={errorMessageStyle}>
                    <p style={errorTextStyle}>Error: {error}</p>
                    <button 
                        onClick={() => mode === 'multi' ? fetchMultipleProfiles(count) : fetchIndividualProfile(userName)}
                        disabled={loading}
                        style={retryBtnStyle}
                    >
                        Try Again
                    </button>
                </div>
            )}

            <div style={profileContainerStyle}>
                {profiles.length > 0 ? (
                    profiles.map((user) => (
                        <div key={user.id} style={profileCardStyle}>
                            <img 
                                src={user.avatar_url} 
                                alt={`${user.login}'s avatar`} 
                                style={avatarStyle}
                            />
                            <div style={profileInfoStyle}>
                                <h2 style={profileNameStyle}>{user.login}</h2>
                                {user.name && <p style={nameStyle}>{user.name}</p>}
                                {user.bio && <p style={bioStyle}>{user.bio}</p>}
                                <div style={statsStyle}>
                                    {user.followers !== undefined && (
                                        <span style={statSpanStyle}>Followers: {user.followers}</span>
                                    )}
                                    {user.public_repos !== undefined && (
                                        <span style={statSpanStyle}>Repos: {user.public_repos}</span>
                                    )}
                                </div>
                                <a 
                                    href={user.html_url} 
                                    target='_blank' 
                                    rel="noopener noreferrer"
                                    style={profileLinkStyle}
                                >
                                    View Profile
                                </a>
                            </div>
                        </div>
                    ))
                ) : (
                    !loading && !error && <div style={noResultsStyle}>No profiles to display</div>
                )}
            </div>
        </main>
    );
}

export default Body;