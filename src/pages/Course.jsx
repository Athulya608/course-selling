import React from 'react'
import { FaStar } from "react-icons/fa";

function Course() {
  return (
    <>
      <div>
        <h4 style={{marginLeft:"10px",color:'Black',marginTop:'20px',textAlign:'center'}}>Trending Courses</h4>
        <div className="row ms-5">
              <div id='cards' className="col-3 container ms-5 border border-light rounded-3 bg-white m-3 w-20 h-100" >
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8wBfpU182jtIHu9ICv7kNS1_H9zTrDFdj1Q&s" alt="" style={{ cursor: 'pointer' }} width='300px' height='150px' className='rounded-3 mt-2 m-3' />
              
              <h5> IBM Generative AI Engineering </h5><br />
              <p>The IBM Generative AI Engineering course teaches the fundamentals of generative AI, including large language models and prompt engineering. It focuses on practical skills to build, deploy, and apply AI solutions in real-world projects.</p>
              <h6>$699</h6> 
              <FaStar />  4.7
            </div>

              <div id='cards' className="col-3 container ms-5 border border-light rounded-3 bg-white m-3 w-20 h-100" >
              <img src="https://d3eqn3hw2x95rk.cloudfront.net/course_image/mearn.jpg" alt="" style={{ cursor: 'pointer' }} width='300px' height='150px' className='rounded-3 mt-2 m-3' />
              
              <h5> IBM Generative AI Engineering </h5><br />
              <p>The MEA(R)N Stack Web Development Expert course focuses on building full-stack web applications using MongoDB, Express.js, Angular or React, and Node.js. It emphasizes hands-on development, real-world projects.</p>
              <h6>$2899</h6> 
              <FaStar />  4.9
            </div>

              <div id='cards' className="col-3 container ms-5 border border-light rounded-3 bg-white m-3 w-20 h-100" >
              <img src="https://d3eqn3hw2x95rk.cloudfront.net/course_image/robotic.jpeg" alt="" style={{ cursor: 'pointer' }} width='300px' height='150px' className='rounded-3 mt-2 m-3' />
              
              <h5> Robotics with AI & IoT Training</h5><br />
              <p>Robotics with AI & IoT Training introduces learners to intelligent robotic systems by combining artificial intelligence, sensors, and IoT technologies. The course focuses on hands-on projects, automation, and real-world applications.</p>
              <h6>$4899</h6> 
              <FaStar />  4.6
            </div>
        </div>
      </div>

        <div className="row ms-5">
              <div id='cards' className="col-3 container ms-5 border border-light rounded-3 bg-white m-3 w-20 h-100" >
              <img src="https://d3eqn3hw2x95rk.cloudfront.net/course_image/django-course-thumbnail.jpg" alt="" style={{ cursor: 'pointer' }} width='300px' height='150px' className='rounded-3 mt-2 m-3' />
              
              <h5> Python Django - React - Full Stack Web Development Expert </h5><br />
              <p>The Python Django – React Full Stack Web Development Expert  course teaches how to build complete web applications using Django for the backend and React for the frontend. It focuses on practical development, APIs, and real-world project experience.
</p>
              <h6>$1999</h6> 
              <FaStar />  4.6
            </div>

              <div id='cards' className="col-3 container ms-5 border border-light rounded-3 bg-white m-3 w-20 h-100" >
              <img src="https://d3eqn3hw2x95rk.cloudfront.net/course_image/ds_cjuFo7i.jpeg" alt="" style={{ cursor: 'pointer' }} width='300px' height='150px' className='rounded-3 mt-2 m-3' />
              
              <h5> PYTHON DATA SCIENCE - ML - AI - & Power BI </h5><br />
              <p>The Python Data Science – ML – AI & Power BI course covers data analysis, machine learning, and AI using Python, along with data visualization and reporting using Power BI. It focuses on hands-on projects and real-world data-driven insights.</p>
              <h6>$2599</h6> 
              <FaStar />  4.5
            </div>

              <div id='cards' className="col-3 container ms-5 border border-light rounded-3 bg-white m-3 w-20 h-100" >
              <img src="https://d3eqn3hw2x95rk.cloudfront.net/course_image/asp.net.jpg" alt="" style={{ cursor: 'pointer' }} width='300px' height='150px' className='rounded-3 mt-2 m-3' />
              
              <h5> Asp.net MVC with Angular - Full Stack</h5><br />
              <p>The ASP.NET MVC with Angular – Full Stack course provides in-depth training on building robust, enterprise-level web applications using ASP.NET MVC and Angular. It covers backend logic, RESTful APIs, frontend integration, authentication, and deployment with a strong foundation.
</p>
              <h6>$2899</h6> 
              <FaStar />  4.8
            </div>
        </div>
      


    </>
  )
}

export default Course
