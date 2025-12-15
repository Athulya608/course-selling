import React from 'react'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

function Contact() {
  return (
    <>
      <div className="row">
        <div className="col-2"></div>
        <div className="col-6 m-3">
          <h4>Keep In Touch With Us</h4>
          <p>If you require clarifications on any of the courses or the admission process ,<br/> we are happy to help.</p>
        </div> 
      </div>
      <div className="row">
        <div className="col-4 "></div>
        <div className="col-4  " style={{height:'450px', width:'500px'}} >
          <h3 className='mb-3'>Get in Touch</h3>
          
          <TextField id="standard-basic" label="Name:" variant="standard" />
          <TextField id="standard-basic" label="Email:" variant="standard" className='ms-5' />
          <TextField id="standard-basic" label="Phone No:" variant="standard"  className='mt-4'/>
          <TextField id="standard-basic" label="City:" variant="standard" className='mt-4 ms-5 mb-4' />
          <TextField multiline rows={5} id="standard-basic" label="Message..." variant="outlined" className='mt-4' sx={{width:'450px'}}/>
          <Button variant="contained" sx={{marginTop:'30px', }}>Reach Out</Button>
          </div>
        <div className="col-4"></div>
      </div>
    </>
  )
}

export default Contact
