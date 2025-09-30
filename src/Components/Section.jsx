import React from 'react';
import "./Section.css";

const Section= () => {
    return (
        <div className='section'>
            <div className='section2'>
                <div className='sec3'>
                    <p>Best Selling Designs</p>
                    <div className='border'></div>
                </div>
                <div className='sec4'>    
                    <div className='cate1'>
                        <img src='images/jewelry1.png' alt="cate1"/>
                        <div className='def'>
                            <div className='intro'>
                                <div className="now">
                                    <p>EARRINGS</p>
                                </div>
                                <div className="price">
                                    <p>Price : ₹ 26200</p>
                                </div>
                            </div> 
                            <div className='read'>
                                <p>Read More</p>
                            </div>   
                        </div> 
                           
                    </div>
                    <div className='cate2'>
                        <img src='images/jewelry2.png' alt="cate2"/>
                        <div className='def'>
                            <div className='intro'>
                                <div className="now">
                                    <p>BRACELETS</p>
                                </div>
                                <div className="price">
                                    <p>Price : ₹ 43964</p>
                                </div>
                            </div> 
                            <div className='read'>
                                <p>Read More</p>
                            </div>   
                        </div>    
                    </div>

                    <div className='cate3'>
                        <img src='images/jewelry3.png' alt="cate3"/>
                        <div className='def'>
                            <div className='intro'>
                                <div className="now">
                                    <p>FINGER RING</p>
                                </div>
                                <div className="price">
                                    <p>Price : ₹ 17000</p>
                                </div>
                            </div> 
                            <div className='read'>
                                <p>Read More</p>
                            </div>   
                        </div>    
                    </div>

                    <div className='cate4'>
                        <img src='images/jewelry4.png' alt="cate4"/>
                        <div className='def'>
                            <div className='intro'>
                                <div className="now">
                                    <p>PENDANTS</p>
                                </div>
                                <div className="price">
                                    <p>Price : ₹ 28300</p>
                                </div>
                            </div>
                            <div className='read'>
                                <p>Read More</p>
                            </div>
                        </div>    
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Section;
