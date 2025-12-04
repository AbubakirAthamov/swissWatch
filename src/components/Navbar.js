"use client";
import Image from 'next/image';
import cancel from '@/assets/img/icons8-multiply-50.svg'
import menu from '@/assets/img/icons8-menu.svg'
import sun from '@/assets/img/icons8-sun-50.svg'
import moon from '@/assets/img/icons8-moon-30.svg'

import { useState, useEffect } from "react";
import '@/assets/styles/main.scss'
import Link from "next/link";

export default function Navbar() {

    const [isDark, setIsDark] = useState(false);

    const toggleColor = (event) => {
        event.preventDefault(); // Prevent the default action
        setIsDark(prevIsDark => !prevIsDark); // Toggle the isDark state
        document.body.classList.toggle('dark-mode', !isDark); // Toggle dark-mode class on body
    };


    const [isOpen, setIsOpen] = useState(false);
    const handleClose = () => {
        setIsOpen(false);
    };
    const handleOpen = () => {
        setIsOpen(true);

    };

    const updateNavVisibility = () => {
        setWindowWidth(window.innerWidth < 800); // Check window width
    };
    const [windowWidth, setWindowWidth] = useState(0);

    useEffect(() => {
        updateNavVisibility();
        window.addEventListener("resize", updateNavVisibility);
        return () => {
            window.removeEventListener("resize", updateNavVisibility);
        };
    }, []);



    return (
        <nav className="nav">

            <div className="nav__header">

                <Link href="/"    className="nav__header-logo">SwissWatch</Link>
                <ul className="nav__header-list">
                    <Link href="/classic" className="nav__header-link"> Classic </Link>
                    <Link href="/tissot" className="nav__header-link"> Tissot </Link>
                    <Link href="/smart-watches" className="nav__header-link"> Smart Watches </Link>
                    <Link href="/classic" className="nav__header-link"> MEN </Link>
                </ul>
                <form  className="nav__header-form">
                    <img src={menu} alt=""/>
                    <button className="nav__header-form-btn" onClick={toggleColor}>{isDark ? (
                        <Image src={sun} alt="Light Mode"  className="btn__img"/>
                    ) : (
                        <Image src={moon} alt="Dark Mode" className="btn__img"/>
                    )}</button>
                    {!isOpen ? (
                        <button className="nav__header-form-menu-btn"  onClick={handleOpen} type="button" style={{display: windowWidth ? 'flex' : "none"}}>
                            <Image className="nav__header-form-menu" src={menu} alt="Open Menu" />


                        </button>
                    ) : (
                        // Render the Close button if the section is open
                        <button className="nav__header-form-menu-btn"  onClick={handleClose} type="button"  style={{display: windowWidth? 'flex' : "none"}}>
                            <Image className="nav__header-form-menu"  src={cancel} alt="Open Menu" />
                        </button>
                    )}
                </form>
            </div>
            <div className="nav__active" style={{display: isOpen && windowWidth ? 'block' : 'none'}}>
                <ul className="nav__active-list">
                    <Link href="/classic" className="nav__active-link"> Classic </Link>
                    <Link href="/tissot" className="nav__active-link"> Tissot </Link>
                    <Link href="/smart-watches" className="nav__active-link"> Smart Watches </Link>
                    <Link href="/classic" className="nav__active-link"> MEN </Link>
                </ul>
            </div>


        </nav>
    );
}
