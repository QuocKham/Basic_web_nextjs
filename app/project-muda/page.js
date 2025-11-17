"use client"; 

import React from 'react';
import Link from 'next/link'; 

// Các biến style (tương tự như các trang phụ khác)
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

// Style cho khung "Đang thi công"
const constructionStyle = {
    color: 'white', 
    textAlign: 'center', 
    fontSize: '1.2rem',
    fontFamily: 'var(--pixel-font)',
    padding: '40px',
    border: '4px solid var(--gradient-start)', // Dùng màu CSS của bạn
    backgroundColor: 'rgba(10,10,20,0.7)',
    borderRadius: '4px',
    maxWidth: '600px',
    margin: '0 auto' // Tự động căn giữa
};

export default function ProjectMudaPage() {
    return (
        <main style={pageStyle}> 
            <Link href="/#projects" style={backLinkStyle}>
                &lt; Back
            </Link>
            
            <h1 style={{ fontFamily: 'var(--pixel-font)', color: 'white', textAlign: 'center', marginBottom: '40px' }}>
                Project: Muda
            </h1>
            
            <div style={constructionStyle}>
                <img 
                    src="/image/dance.gif"
                    alt="Đang thi công..." 
                    style={{ 
                        width: '80px', 
                        height: '80px', 
                        imageRendering: 'pixelated',
                        marginBottom: '20px',
                    }} 
                />
                <p>Đang trong quá trình thi công...</p>
                <p>Coming soon!</p>
            </div>
            
        </main>
    );
}