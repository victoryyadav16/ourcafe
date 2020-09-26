import React, { Component } from 'react';
import Carousel from 'react-bootstrap/lib/Carousel';
import { Link } from 'react-router-dom';
import './HomeCarousel.css';

class HomeCarousel extends Component {
    render() {    
      return (
       <div className="homeCarousel">         
        <Carousel> 
          <Carousel.Item >
            <img className="d-block w-100" src={'assets/img/slider-01.jpg'}  /> 
            <Carousel.Caption> 
              <h3>Welcome To <br/> Our Cafe</h3>
              <p className="m-b-40">See how your users experience your website in realtime or view  <br/> 
							trends to see any changes in performance over time.</p>
              <Link className="btn btn-outline-white" to="/MenuPage">Go to Menu</Link>
              </Carousel.Caption> 
              <div className="overlay-background"></div>
              </Carousel.Item > 
              <Carousel.Item>
                <img className="d-block w-100" src={'assets/img/slider-02.jpg'} />
                <Carousel.Caption> 
                  <h3>Welcome To <br/> Yamifood Restaurant</h3> 
                  <p className="m-b-40">See how your users experience your website in realtime or view  <br/> 
							trends to see any changes in performance over time.</p>
              <Link className="btn btn-outline-white" to="/MenuPage">Go to Menu</Link>
                  </Carousel.Caption> 
                  <div className="overlay-background"></div>
                  </Carousel.Item>
                  <Carousel.Item> 
                  <img className="d-block w-100" src={'assets/img/slider-03.jpg'} /> 
                  <Carousel.Caption>
                  <h3>Welcome To <br/> Our Cafe</h3>
              <p className="m-b-40">See how your users experience your website in realtime or view  <br/> 
							trends to see any changes in performance over time.</p>
              <Link className="btn btn-outline-white" to="/MenuPage">Go to Menu</Link>
                    </Carousel.Caption>
                    <div className="overlay-background"></div>
                    </Carousel.Item> 
                    </Carousel>
                   
         </div>
        );
    }
  }
  
  export default HomeCarousel;