import React from 'react'

const Footer = () => {
  return (
    <div className='bg-black text-white flex justify-center items-center content-center mt-5'>
      <footer className="footer footer-horizontal footer-center bg-base-200 text-base-content rounded p-10">
     
        <aside>
          <p className='font-sans' >
            Copyright © {new Date().getFullYear()} - Bnkai Zhin
          </p>
        </aside>
      </footer>
    </div>
  );
}

export default Footer

     {/* --- Social Media (Left Side) --- */}
//           <div className="grid grid-cols-3 gap-6">
//             <a
//               href="https://www.facebook.com/prebuiltui"
//               target="_blank"
//               rel="noreferrer"
//             >
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 width="24"
//                 height="24"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 className="lucide lucide-facebook size-5 hover:text-indigo-500"
//                 aria-hidden="true"
//               >
//                 <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3.64l.36-4h-4V7a1 1 0 0 1 1-1h3z" />
//               </svg>
//             </a>

//             <a
//               href="https://www.instagram.com/prebuiltui"
//               target="_blank"
//               rel="noreferrer"
//             >
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 width="24"
//                 height="24"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 className="lucide lucide-instagram size-5 hover:text-indigo-500"
//                 aria-hidden="true"
//               >
//                 <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
//                 <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
//                 <line x1="17.5" x2="17.5" y1="6.5" y2="6.5" />
//               </svg>
//             </a>

//             <a
//               href="https://www.youtube.com/@prebuiltui"
//               target="_blank"
//               rel="noreferrer"
//             >
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 width="24"
//                 height="24"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 className="lucide lucide-youtube size-5 hover:text-indigo-500"
//                 aria-hidden="true"
//               >
//                 <path d="M2.5 8.5c.2-1.6 1.3-2.9 2.9-3.1 3.7-.4 10.5-.4 14.2 0 1.6.2 2.7 1.5 2.9 3.1.3 2.2.3 5.8 0 8-.2 1.6-1.3 2.9-2.9 3.1-3.7.4-10.5.4-14.2 0-1.6-.2-2.7-1.5-2.9-3.1a57 57 0 0 1 0-8Z" />
//                 <path d="m10 15 5-3-5-3v6z    " />
//               </svg>
//             </a>
//           </div>
