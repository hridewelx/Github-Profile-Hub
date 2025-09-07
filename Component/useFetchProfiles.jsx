import { useEffect, useState } from "react";

export default function useFetchProfiles() {

    const [profiles, setProfiles] = useState([]);
    const [count, setCount] = useState('');
    const [userName, setUserName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [mode, setMode] = useState('multi');

    const fetchMultipleProfiles = async (countValue = count) => {
        const perPage = Math.max(0, countValue);
        try {
            setLoading(true);
            setError(null);
            setMode('multi');
            
            const response = await fetch(`https://api.github.com/users?per_page=${perPage}`);
            
            if (!response.ok) {
                throw new Error(`Failed to fetch data: ${response.status}`);
            }
            const data = await response.json();
            setProfiles(data);
        } catch (err) {
            setError(err.message);
            setProfiles([]);
        } finally {
            setLoading(false);
        }
    };
    
    const fetchIndividualProfile = async (username) => {
        const trimmedUsername = username.trim();
        if (!trimmedUsername) {
            setError('Please enter a username');
            return;
        }
        
        try {
            setLoading(true);
            setError(null);
            setMode('single');
            
            const response = await fetch(`https://api.github.com/users/${trimmedUsername}`);
            
            if (response.status === 404) {
                throw new Error('User not found');
            }
            if (!response.ok) {
                throw new Error(`Failed to fetch data: ${response.status}`);
            }
            
            const data = await response.json();
            setProfiles([data]);
        } catch (err) {
            setError(err.message);
            setProfiles([]);
        } finally {
            setLoading(false);
        }
    };

    const handleModeChange = (newMode) => {
        setMode(newMode);
        setProfiles([]);
        setError(null);
        if (newMode === 'multi') {
            setUserName('');
        } else {
            setCount(10);
        }
    };
    
    useEffect(() => {
        fetchMultipleProfiles();
    }, []);

    return {
        profiles,
        count,
        userName,
        loading,
        error,
        mode,
        setUserName,
        setCount,
        fetchMultipleProfiles,
        fetchIndividualProfile,
        handleModeChange
    };
}