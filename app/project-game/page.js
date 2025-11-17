"use client";

import React from 'react';
import Link from 'next/link';
import SpaceShooterGame from '../../components/SpaceShooterGame';

// Bạn có thể giữ các style inline này cho nhất quán
const pageStyle = {
    padding: '120px 5%',
    minHeight: '100vh',
};

const backLinkStyle = {
    fontFamily: 'var(--pixel-font)',
    color: 'var(--gradient-end)',
    fontSize: '1.2rem',
    textDecoration: 'none',
    display: 'inline-block',
    marginBottom: '40px'
};

// Đây là nội dung trang Project Game
export default function ProjectGamePage() {
    return (
        <main style={pageStyle}> 
            <Link href="/#projects" style={backLinkStyle}>
                &lt; Back
            </Link>
            
            <h1 style={{ fontFamily: 'var(--pixel-font)', color: 'white', textAlign: 'center', marginBottom: '40px' }}>
                Project: Game
            </h1>
            
            <div style={{ color: 'white', textAlign: 'center', fontSize: '1.2rem' }}>
                <SpaceShooterGame />
                <p>Đang trong quá trình chế tạo. Thông cảm cho sự bất tiện này.</p>
                <p>Hãy chơi Space-Ship để giải trí chống chán!!</p>
            </div>
        </main>
    );
}