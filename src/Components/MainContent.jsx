import React from 'react';
import "./MainContent.css";

const MainContent = () => {
    return (
        <div className='maincontent'>
            <div className='maincontent_img'>
                <img src='images/shop-cat.png' alt='shop-cat'/>   
            </div>
            <div className='maincontent_text'>
                <div className='maincontent_text1'>
                    <p>Joyful Jewelry Shared For Generations!</p>
                </div>
                <div className='maincontent_text2'>
                    <p>Embrace Love And Beauty With Unique & Genuine Jewelry.</p>
                </div>
                <div className='maincontent_text3'>
                    <p>Our values are upheld within high quality tailoring, fabric insight and innovative design alongside the desire for innovative and the natural beauty with versatility and top of mind allowing the investment pieces.</p>
                </div>
                <div className='maincontent_text4'>
                    <p>Our online and retail orders are all packed in-house, which was a conscious decision from the very beginning. This way we are able to have personal contact with all customers.</p>
                </div>
                <div className='maincontent_text5'>
                    <p>We take pride in our attention to detail, ensuring that our jewelry exudes elegance and Uniqueness. Embrace love, beauty and perfection with every piece we create!</p>
                </div>
            </div>
        </div>
        
    );
};
export default MainContent;