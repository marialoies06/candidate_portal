import React from 'react'
import '../styles/Home.css'

function Home() {
  const fileInputRef = React.useRef(null);
  const [files, setFiles] = React.useState([]); // ✅ fixed variable name

  const handleButtonClick = () => {
    fileInputRef.current.click(); // Open file picker
  };

  const handleFileChange = (event) => {
    const selectedFiles = Array.from(event.target.files);
    setFiles(selectedFiles);
  };

  return (
      <div className="hero-section py-5">
      <h2 className='fw-bold'>AI-Powered Document Analysis and Summary Solution</h2>
      <p className='text-muted mb-4'>An AI-Powered Dashboard Designed for Seamless Document Upload,Comprehensive Analysis, and Instant, Accurate Summarization.</p>
       
      {/* Upload Box */}
      <div className='upload-box mx-auto p-4 border rounded'>
        <input 
          type="file"
          accept=".pdf,.doc,.docx"
          multiple
          ref={fileInputRef}
          onChange={handleFileChange}
          style={{display:"none"}}
          />


        <div className='upload-inner'>
          <i className='bi bi-cloud-arrow-up display-5 text-primary'></i>
          <p className='mt-3 mb-1 fw-bold'>Click to Upload or Drag PDF/DOC here</p>
          <small className='text-muted'>Skills are extracted from the resume to connect you with the right opportunities</small>
          <div className='mt-3'>
            <button className="btn btn-primary btn-lg mt-3" onClick={handleButtonClick}>Upload Resume</button>
          </div>
        </div>

        {/* Show selected files */}
        {files.length > 0 && (
          <div className="mt-4">
            <h5>Selected Files:</h5>
            <ul className="list-unstyled">
              {files.map((file, index) => (
                <li key={index} className="text-muted">
                  📄 {file.name}
                </li>
              ))}
            </ul>
          </div>
        )}

      </div>
    </div>
    
  )
}

export default Home