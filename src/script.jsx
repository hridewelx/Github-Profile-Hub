import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import Header from '../Component/Header';
import Body from '../Component/Body';


function App() {
    return (
        <div className="app">
            <Header />
            <Body />
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);