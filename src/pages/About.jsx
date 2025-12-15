import React from 'react'

function About() {
  return (
    <>
      <section style={{ background: 'url("https://t3.ftcdn.net/jpg/05/06/32/62/360_F_506326245_2GtSGEjKLDtpHS0FSkEBs4gV34DmTtS5.jpg")', width: '100%', height: '350px', backgroundRepeat: 'no-repeat', backgroundSize: 'cover' }}>
      </section>
      <section>
        <p style={{ margin: '40px', fontSize: '20px', padding: '10px', fontWeight: 'bold' }}>
          We are an online course platform built to make learning practical, accessible, and results-driven. Our mission is to help learners develop real-world skills through high-quality courses created by experienced professionals. Each course is carefully structured with clear explanations, hands-on examples, and flexible learning options so you can learn at your own pace. Whether you’re looking to start a new career, upgrade your skills, or explore something new, we’re here to support your growth every step of the way.
        </p>
      </section>

      <section>
        <h2 className='text-center text-primary m-5'>OUR TEAM</h2>
        <div className="row">
          <div className="col-7">
            <p className='ms-5 fs-20  '>
              Our team is made up of passionate educators and industry professionals dedicated to creating simple, practical, and high-quality online learning experiences.
            </p>
            <ul  style={{listStyleType: 'square',fontFamily:'math',marginLeft:'100px', fontSize:'22px',marginTop:'30px',padding:'20px',fontWeight:'bold'}} >
              <li>Experienced educators and industry experts</li>
              <li>Passionate about quality online learning</li>
              <li>Dedicated to student success and support</li>
              <li>Focused on practical, real-world skills</li>
            </ul>
          </div>
          <div className="col-5">
            <img src="https://img.freepik.com/free-photo/silhouette-confident-businesspeople_1098-1768.jpg?semt=ais_hybrid&w=740&q=80" alt="" className='w-100  pe-5' />
          </div>

        </div>
      </section>

      {/* <div className="row">
          <div className="col-4">
            <img src="https://img.freepik.com/free-photo/about-us-information-service-sharing-join-concept_53876-120431.jpg?semt=ais_hybrid&w=740&q=80" alt="" width="100%" height="500px" />
          </div>
          <div className="col-8">
            <p style={{ fontSize: '20px',fontWeight:"20px", padding: '5px',marginTop:"150px",textAlign:"left" }}>
              We are an online course platform built to make learning practical, accessible, and results-driven. Our mission is to help learners develop real-world skills through high-quality courses created by experienced professionals.<br/> Each course is carefully structured with clear explanations, hands-on examples, and flexible learning options so you can learn at your own pace. Whether you’re looking to start a new career, upgrade your skills, or explore something new, we’re here to support your growth every step of the way.
            </p>

          </div>

        </div> */}








    </>
  )
}

export default About
