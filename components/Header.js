"use client";

import React from 'react';
import Link from 'next/link';

function Header() {
    return (
        <header id="main-header">
            <nav>
                <Link href="/#home" className="logo">Lalarn</Link>
                <ul>
                    <li><Link href="/#home">Home</Link></li>
                    <li className="dropdown">
                        <Link href="/#projects">Project <i className="fas fa-caret-down"></i></Link>
                        <div className="dropdown-content">
                            <Link href="/project-website">Project Website</Link>
                            <Link href="/project-game">Project Game</Link>
                            <Link href="/project-iot">Project IOT</Link>
                            <Link href="/project-muda">Project Muda</Link>
                        </div>
                    </li>
                    <li><Link href="/#about">About</Link></li>
                    <li><Link href="/#contact">Contact</Link></li>
                </ul>
                <div className="social-links">
                </div>
            </nav>
        </header>
    );
}
export default Header;