import React, { useEffect, useState } from "react";
import AllCountries from './AllCountries.json'

const CountriesApp = () => {
    

  return (
    <div>
      <select className="cursor-pointer border line-clamp-1 w-[150px] border-[#E689D2] outline-none px-2">
        <option disabled selected>Select a Country</option>
        {AllCountries?.map((country, index) => (
            <option key={index} id={`count_${index}`} value={country?.name}>
                <img src={country?.image} alt={country?.name} />
                <span>{country?.name}</span>
            </option>
        ))}
      </select>
    </div>
  );
};

export default CountriesApp;

