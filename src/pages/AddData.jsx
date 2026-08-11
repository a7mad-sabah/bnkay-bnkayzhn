import React from 'react'
import Amar from './Amar'
import Tab from '../pages/Tab'
import { BASE_URL } from "../config/api";

const AddData = () => {
  return (
    <div className=" items-center justify-center mt-5 ">
      <div>
        <h1 className="font-extrabold flex  items-center justify-center mt-10 text-white  ">
          جۆری ئەو نموونەیە دیاری بکە کە دەتانەوێت زیادی بکەن{" "}
        </h1>
      </div>

      <div>
        <Tab />
      </div>
    </div>
  );
}

export default AddData