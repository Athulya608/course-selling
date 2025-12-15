import React from 'react'
import Carousel from 'react-bootstrap/Carousel';
import { Link } from 'react-router-dom';

function LandingPage() {
  return (
    <>
      <Carousel>
        <Carousel.Item>
          <img style={{ width: "100%", height: "569px", }} src="https://img.freepik.com/free-photo/still-life-books-versus-technology_23-2150063081.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
          <Carousel.Caption className='center-caption' >
            <h2>Your Learning Journey Starts Here...</h2>
            <Link to={'./course'}><button className='btn btn-primary mt-4'>Join for Courses</button></Link>
          </Carousel.Caption>
        </Carousel.Item>
        
        <Carousel.Item>
          <img style={{ width: "100%", height: "569px" }} src="https://img.freepik.com/premium-photo/flat-lay-back-school-with-purple-supplies_641503-302638.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
          <Carousel.Caption className='center-caption2'>
            <h1 style={{color:"white",fontWeight:"bolder"}}>Our mission is to make learning simple, engaging, and accessible for every student, anytime and anywhere</h1>
            <Link to={'./about'}><button className='btn btn-primary mt-4'>Our Mission</button></Link>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img style={{ width: "100%", height: "569px" }} src="https://img.freepik.com/premium-photo/pastel-purple-3d-illustration-back-school-product-display-podium-stand-side-pencils-books_611870-2620.jpg" alt="" />
          <Carousel.Caption className='center-caption2' >
            <h3 style={{color:"black",fontWeight:"bolder"}}>Get in touch with us for support and inquiries.</h3>
            <Link to={'./contact'}><button className='btn btn-primary mt-4'>Reach Out</button></Link>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </>
  )
}

export default LandingPage
