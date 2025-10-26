import React, { useState } from "react";
import AllCountries from "./AllCountries.json";

const Bkp = () => {
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleSelect = (country) => {
    setSelected(country);
    setOpen(false);
    setSearchTerm(""); // clear search on select
  };

  const filteredCountries = AllCountries.filter((country) =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-40 relative">
      {/* Selected Item */}
      <div
        onClick={() => setOpen(!open)}
        className="border border-[#E689D2] p-2 rounded-md flex items-center justify-between cursor-pointer bg-white text-black"
      >
        {selected ? (
          <div className="flex items-center gap-2">
            <img src={selected.image} alt={selected.name} className="w-6 h-4" />
            <span>{selected.name}</span>
          </div>
        ) : (
          <span className="text-black">Select a Country</span>
        )}
        <span>{open ? "▲" : "▼"}</span>
      </div>

      {/* Dropdown */}
      {open && (
        <div className="absolute z-10 w-full text-black bg-white border border-[#E689D2] mt-1 rounded-md shadow-lg">
          {/* Search input */}
          <div className="p-2">
            <input
              type="text"
              placeholder="Search country..."
              className="w-full !h-[35px] p-1 border rounded outline-none text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Country list */}
          <ul className="max-h-40 overflow-y-auto">
            {filteredCountries.length > 0 ? (
              filteredCountries.map((country, index) => (
                <li
                  key={index}
                  onClick={() => handleSelect(country)}
                  className="flex items-center gap-2 p-2 hover:bg-[#f0e8f4] cursor-pointer"
                >
                  <img
                    src={country.image}
                    alt={country.name}
                    className="w-6 h-4"
                  />
                  <span>{country.name}</span>
                </li>
              ))
            ) : (
              <li className="text-gray-500 p-2 text-sm">No results found</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Bkp;
