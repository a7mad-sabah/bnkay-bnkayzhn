import React, { useState } from 'react'
import { SearchData } from '../SearchData'
import { data } from 'react-router-dom';



const Serch = () => {

const [search, setserch] = useState("");

const Updatesearch = (e) => {

setserch(e.target.value)

}


  return (
    <div>
      <div
        className="mt-10  cursor-default"
      >
        <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
            
                * {
                    font-family: 'Poppins', sans-serif;
                }
            `}</style>
        <h1 className="text-3xl font-semibold text-center mx-auto">
          Latest Blog
        </h1>
        <p className="text-sm text-slate-500 text-center mt-2 max-w-lg mx-auto">
          Stay ahead of the curve with fresh content on code, design, startups,
          and everything in between.
        </p>
      </div>

      <div className=" flex justify-center items-center m-10">
        <div className="flex items-center border pl-4 gap-2 bg-white border-gray-500/30 h-[46px] rounded-full overflow-hidden max-w-md w-full">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            viewBox="0 0 30 30"
            fill="#6B7280"
          >
            <path d="M13 3C7.489 3 3 7.489 3 13s4.489 10 10 10a9.95 9.95 0 0 0 6.322-2.264l5.971 5.971a1 1 0 1 0 1.414-1.414l-5.97-5.97A9.95 9.95 0 0 0 23 13c0-5.511-4.489-10-10-10m0 2c4.43 0 8 3.57 8 8s-3.57 8-8 8-8-3.57-8-8 3.57-8 8-8" />
          </svg>
          <input
            type="text"
            className="w-full h-full outline-none text-sm text-gray-500"
            placeholder="Serch for anythink"
            onChange={Updatesearch}
          />
          {/* <button
            type="submit"
            className="bg-indigo-500 w-32 h-9 rounded-full text-sm text-white mr-[5px]"
          
          >
            Search
          </button> */}
        </div>
      </div>

      <div className="ml-20  cursor-default">
        <div className=" grid grid-cols-3 gap-5 w-full">
          {SearchData.filter((data) => {
            if (search === "") return data;
            else if (data.name.toLowerCase().includes(search.toLowerCase()))
              return data;
            else if (data.phone.includes(search.toLowerCase())) return data;
            else if (data.email.includes(search.toLowerCase())) return data;
          }).map((data, index) => {
            return (
              <div className="card bg-base-100 w-96 border rounded hover:shadow-2xs shadow-blue-800">
                <figure className="px-5 pt-5">
                  <img
                    src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                    alt="Shoes"
                    className="rounded-xl"
                  />
                </figure>
                <div className="card-body items-center text-center ">
                  <div key={index}>
                    <div>{data.name}</div>
                    <div>{data.email}</div>
                    <div>{data.phone}</div>
                  </div>

                  <div className="card-actions">
                    {/* <button className="btn btn-primary ">Buy Now</button> */}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );


  
}

export default Serch