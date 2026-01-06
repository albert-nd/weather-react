import { useState } from "react";

const SearchBar = ({ fetchWeather }) => {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      fetchWeather(city);
      setCity("");
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-3 sm:gap-0 mt-4"
      >
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="
            w-full
            flex-1
            p-3 sm:p-4
            text-sm sm:text-base
            border border-gray-300
            bg-black/80 text-white
            outline-none
            focus:bg-black/60
            rounded-full sm:rounded-l-full sm:rounded-r-none
          "
        />

        <button
          type="submit"
          className="
            w-full sm:w-auto
            bg-blue-600 text-black
            px-6 py-3 sm:py-4
            text-sm sm:text-base
            border border-gray-300
            rounded-full sm:rounded-r-full sm:rounded-l-none
            hover:text-gray-300 hover:bg-blue-700
            transition duration-300
          "
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
