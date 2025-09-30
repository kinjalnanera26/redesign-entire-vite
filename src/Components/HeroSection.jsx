import React from "react";
import "./HeroSection.css";

const HeroSection = () => {
    return(
        <section>
            <div className="HeroSection">
                <div className="text">
                    <p>Discover Our Collections</p>
                    
                </div>
                <div className="heroimages">
                    <div className="image1">
                        <img src="images/image1.png" alt="image1"/>
                        <p>Necklace Set</p>
                    </div> 
                    <div className="image1">
                        <img src="images/image2.png" alt="image2"/>
                        <p>Earrings</p>
                    </div> 
                    <div className="image1">
                        <img src="images/image3.png" alt="image3"/>
                        <p>Chain Pendant</p>
                    </div> 
                    <div className="image1">
                        <img src="images/image4.png" alt="image4"/>
                        <p>Bangles</p>
                    </div> 
                    <div className="image1">
                        <img src="images/image5.png" alt="image5"/>
                        <p>Finger Ring</p>
                    </div> 
                    <div className="image1">
                        <img src="images/image6.png" alt="image6"/>
                        <p>Hathpans</p>
                    </div> 

                </div>

            </div>
        </section>

    );
};

export default HeroSection;