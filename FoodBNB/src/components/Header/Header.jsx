import React from 'react'
import './Header.css'
import intro from '../../assets/intro_video.mp4'

const Header = () => {
    return (
        <div className="app">
            {/* Hero Section */}
            <div className="hero-container">
                {/* Background Video */}
                <video
                    className="hero-video"
                    src={intro}
                    autoPlay
                    loop
                    muted
                    playsInline
                ></video>

                {/* Hero Text */}
                <div className="hero-text">
                    <h1>Delicious Food</h1>
                    <p>Fresh · Tasty · Healthy</p>

                    {/* Store Buttons */}
                    <div className="store-buttons">
                        <a
                            href="#"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="android-btn"
                        >
                            <img
                                src="/Google play.svg"
                                alt="Google Play"
                                className="store-icon"
                            />
                        </a>
                        <a
                            href="#"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ios-btn"
                        >
                            <img
                                src="/Google play Ios.svg"
                                alt="App Store"
                                className="store-icon"
                            />
                        </a>
                    </div>
                </div>

                {/* Scroll Down */}
                <div className="scroll-text">
                    <span className="scroll-text-bounce">Scroll Down</span>
                    <div className="arrows">
                        <img
                            src="/Down Arrow.svg"
                            alt="Down Arrow"
                            className="down-arrow bounce"
                        />
                    </div>
                </div>
            </div>

            {/* Next Content Section */}
            <div className="content">
                <h2>About Our Food</h2>
                <p>Here begins the rest of your page content...</p>
            </div>
        </div>
    )
}

export default Header
