import React from 'react'

const Footer = () => {
  return (
    <div className='bg-black text-white flex justify-center items-center content-center mt-5'>
      <footer className="footer footer-horizontal footer-center bg-base-200 text-base-content rounded p-10">
     
        <aside>
          <p className='font-sans' >
            Copyright © {new Date().getFullYear()} - 
          </p>
        </aside>
      </footer>
    </div>
  );
}

export default Footer

