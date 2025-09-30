import React from "react";
import "./LatestTrends.css";
const LatestTrends = () => {
  return (
    <section>
      <div className="letesttrend">
        <div className="heading">
          <div className="heading1">
            <p>Latest Trends</p>
          </div>
          <div className="heading2">
            <p>Immerse yourself in our curated selection of exquisite jewelry, designed to combine timeless elegance with modern flair.</p>
          </div>
        </div>
        <div className="trendphotos">
          <div className="trendphoto1">
            <div className="photo1">
              <div className='arrival1'>
                  <img src='images/arrival1.png' alt="arrival1"/>
                  <div className='def1'>
                    <div className="intro">
                        <div className="now">
                            <p>NECKLACE</p>
                        </div>
                        <div className="price">
                            <p>Price : ₹123964</p>
                        </div>
                    </div>  
                    <div className="read">
                      <p>Read More</p>
                    </div>  
                  </div>    
              </div>
              <div className='arrival2'>
                  <img src='images/arrival22.png' alt="arrival2"/>
                  <div className='def1'>
                    <div className="intro">
                      <div className="now">
                          <p>Bracelets</p>
                      </div>
                      <div className="price">
                          <p>Price : ₹ 43964</p>
                      </div>
                    </div> 
                    <div className="read">
                      <p>Read More</p>
                    </div> 
                  </div> 
              </div>
            </div>
            <div className="photo2"> 
              <div className='arrival3'>
                  <img src='images/arrival23.png' alt="arrival3"/>
                  <div className='def1'>
                    <div className="intro">
                      <div className="now">
                          <p>Diamond Necklace</p>
                      </div>
                      <div className="price">
                          <p>Price : ₹243964</p>
                      </div>
                    </div>
                    <div className="read">
                      <p>Read More</p>
                    </div>  
                  </div> 
              </div>
              <div className='arrival4'>
                  <img src='images/arrival24.png' alt="arrival4"/>
                  <div className='def1'>
                    <div className="intro">
                      <div className="now">
                          <p>Pink Diamond Necklace</p>
                      </div>
                      <div className="price">
                          <p>Price : ₹183964</p>
                      </div>
                    </div>
                    <div className="read">
                      <p>Read More</p>
                    </div>  
                  </div> 
              </div>
            </div>  
          </div>  
          <div className="trendphoto2">
            <div className="photo3">
              <div className='arrival5'>
                  <img src='images/arrival51.png' alt="arrival5"/>
                  <div className='def1'>
                    <div className="intro">
                      <div className="now">
                          <p>Necklace</p>
                      </div>
                      <div className="price">
                          <p>Price : ₹192930</p>
                      </div>
                    </div> 
                    <div className="read">
                      <p>Read More</p>
                    </div> 
                  </div> 
              </div>
              <div className='arrival6'>
                  <img src='images/arrival52.png' alt="arrival6"/>
                  <div className='def1'>
                    <div className="intro">
                      <div className="now">
                          <p>Earrings</p>
                      </div>
                      <div className="price">
                          <p>Price : ₹4930</p>
                      </div>
                    </div> 
                    <div className="read">
                      <p>Read More</p>
                    </div> 
                  </div>
              </div>
            </div>
            <div className="photo4">  
              <div className='arrival7'>
                  <img src='images/arrival53.png' alt="arrival7"/>
                  <div className='def1'>
                    <div className="intro">
                      <div className="now">
                          <p>Diamond Necklace Set</p>
                      </div>
                      <div className="price">
                          <p>Price : ₹212930</p>
                      </div>
                    </div>
                    <div className="read">
                      <p>Read More</p>
                    </div>  
                  </div>
              </div>
              <div className='arrival8'>
                  <img src='images/arrival43.png' alt="arrival8"/>
                  <div className='def1'>
                    <div className="intro">
                      <div className="now">
                          <p>Diamond Necklace</p>
                      </div>
                      <div className="price">
                          <p>Price : ₹223730</p>
                      </div>
                    </div>
                    <div className="read">
                      <p>Read More</p>
                    </div>  
                  </div>
              </div>
            </div>  
          </div>  
        </div>
        <div className="viewall">
          <a href="/ViewAllTrends">
            <p>VIEW ALL</p>
          </a> 
        </div>
      </div>   
    </section>
  );
};
export default LatestTrends;
