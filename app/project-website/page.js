"use client";

import React from 'react';
import Link from 'next/link';

import PikachuDemo from '../../components/PikachuDemo';
import WeatherDemo from '../../components/WeatherDemo';
import ExchangeRateWidget from '../../components/ExchangeRateWidget';

// Style cho toàn bộ trang
const pageStyle = {
    padding: '120px 5%',
    minHeight: '100vh',
};

// Style cho container bọc các card API
const containerStyle = {
    display: 'flex',
    gap: '30px',
    flexWrap: 'wrap',
    justifyContent: 'center',
};

// Style cho nút "Quay lại"
const backLinkStyle = {
    fontFamily: 'var(--pixel-font)',
    color: 'var(--gradient-end)',
    fontSize: '1.2rem',
    textDecoration: 'none',
    display: 'inline-block',
    marginBottom: '40px'
};

// 2. Component Trang
export default function ProjectWebsitePage() {
    return (
        <main style={pageStyle}> 
            <Link href="/#projects" style={backLinkStyle}>
                &lt; Back
            </Link>
            
            <h1 style={{ fontFamily: 'var(--pixel-font)', color: 'white', textAlign: 'center', marginBottom: '40px' }}>
                Project: Website (API Demos)
            </h1>
            
            <div style={containerStyle}>
                <PikachuDemo />
                <WeatherDemo />
                <ExchangeRateWidget />
            </div>
        </main>
    );
}