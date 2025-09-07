import React from 'react';
import { useFetchProfiles } from './components/useFetchProfiles';

function App() {
    const {
        profiles,
        loading,
        error,
        mode,
        setUserName,
        setCount,
        fetchMultipleProfiles,
        fetchIndividualProfile,
        handleModeChange
    } = useFetchProfiles();

    const handleSearch = () => {
        if (mode === 'single') {
            fetchIndividualProfile(userName);
        } else {
            fetchMultipleProfiles();
        }
    };

    return (
        <div>
            <h1>GitHub Profile Fetcher</h1>
            <div>
                <button onClick={() => handleModeChange('multi')}>Fetch Multiple Profiles</button>
                <button onClick={() => handleModeChange('single')}>Fetch Individual Profile</button>
            </div>
            {mode === 'single' && (
                <div>
                    <input
                        type="text"
                        placeholder="Enter GitHub username"
                        onChange={(e) => setUserName(e.target.value)}
                    />
                    <button onClick={handleSearch}>Search</button>
                </div>
            )}
            {mode === 'multi' && (
                <div>
                    <input
                        type="number"
                        placeholder="Number of profiles"
                        onChange={(e) => setCount(e.target.value)}
                    />
                    <button onClick={handleSearch}>Fetch Profiles</button>
                </div>
            )}
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error}</p>}
            <div>
                {profiles.map((profile) => (
                    <div key={profile.id}>
                        <h2>{profile.login}</h2>
                        <img src={profile.avatar_url} alt={profile.login} width="100" />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;