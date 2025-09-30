import React, { useState, useEffect } from "react";
import "./Header.css";

const Header = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const images = ["images/entira1.png", "images/entira2.png", "images/entira3.png"];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [images.length]);


    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <section>
            <div className="header">
                <div className="bgimages">
                    <div className="bg1" style={{ display: currentIndex === 0 ? "block" : "none" }}>
                        <img src="images/b1.jpg" alt="bg1" />
                        <div className="logo-container">
                            <img src="images/logo-entira.png" alt="Logo"/>
                            <div className='email'>
                                <p>Email us</p>
                            </div>
                            <div className='login'>
                                <p>Login</p>
                            </div>
                        </div>
                        <div className="text-overlay">
                            <h1>WELCOME TO ENTIRA</h1>
                            <p>Where Global Elegance Meets Craftsmanship. Import-Export of Premium Fashion Jewelry.</p>
                            <p>At Entira, we specialize in sourcing and delivering high-quality fashion jewelry worldwide. Our unique designs blend traditional craftsmanship with modern aesthetics, bringing global trends to wholesale markets.</p>
                        </div>
                    </div>
                    <div className="bg2" style={{ display: currentIndex === 1 ? "block" : "none" }}>
                        <img src="images/b2.jpg" alt="bg2" />
                        <div className="logo-container">
                            <img src="images/logo-entira.png" alt="Logo"/>
                            <div className='email'>
                                <p>Email us</p>
                            </div>
                            <div className='login'>
                                <p>Login</p>
                            </div>
                        </div>
                        <div className="text-overlay">
                            <h1>WELCOME TO ENTIRA</h1>
                            <p>Where Global Elegance Meets Craftsmanship. Import-Export of Premium Fashion Jewelry.</p>
                            <p>At Entira, we specialize in sourcing and delivering high-quality fashion jewelry worldwide. Our unique designs blend traditional craftsmanship with modern aesthetics, bringing global trends to wholesale markets.</p>
                        </div>
                    </div>
                    <div className="bg3" style={{ display: currentIndex === 2 ? "block" : "none" }}>
                        <img src="images/b3.jpg" alt="bg3" />
                        <div className="logo-container">
                            <img src="images/logo-entira.png" alt="Logo"/>
                            <div className='email'>
                                <p>Email us</p>
                            </div>
                            <div className='login'>
                                <p>Login</p>
                            </div>
                        </div>
                        <div className="text-overlay">
                            <h1>WELCOME TO ENTIRA</h1>
                            <p>Where Global Elegance Meets Craftsmanship. Import-Export of Premium Fashion Jewelry.</p>
                            <p>At Entira, we specialize in sourcing and delivering high-quality fashion jewelry worldwide. Our unique designs blend traditional craftsmanship with modern aesthetics, bringing global trends to wholesale markets.</p>
                        </div>
                    </div>
                </div>

                {/* Arrows */}
                <button className="arrow-left" onClick={prevSlide}>❮</button>
                <button className="arrow-right" onClick={nextSlide}>❯</button>
            </div>
        </section>
    );
};
export default Header;
