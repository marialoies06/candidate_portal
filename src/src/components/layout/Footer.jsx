import React from 'react'

function Footer() {
  return (
     <footer className="bg-dark text-light py-4 mt-5 container" >
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h5>My App</h5>
            <p className="text-muted">Building amazing things with React and Bootstrap.</p>
          </div>
          <div className="col-md-2">
            <h6>Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-muted text-decoration-none">Home</a></li>
              <li><a href="#" className="text-muted text-decoration-none">About</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Services</a></li>
            </ul>
          </div>
          <div className="col-md-2">
            <h6>Legal</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-muted text-decoration-none">Privacy</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Terms</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Cookie Policy</a></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h6>Subscribe</h6>
            <div className="input-group mb-3">
              <input type="email" className="form-control" placeholder="Email address" />
              <button className="btn btn-primary" type="button">Subscribe</button>
            </div>
          </div>
        </div>
        <hr className="my-4" />
        <div className="text-center text-muted">
          <small>&copy; 2024 My App. All rights reserved.</small>
        </div>
      </div>
    </footer>
  )
}

export default Footer