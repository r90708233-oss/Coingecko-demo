import React from "react";
import StackedBarChartIcon from "@mui/icons-material/StackedBarChart";
import Link from "next/link";

const Filters = ({ setPerPage }) => {
  return (
    <ul className="flex flex-row gap-2 my-5">
      <li
        className="px-3 text-[#000] rounded-full text-xs font-bold "
        style={{ backgroundColor: "#35AF6D" }}
      >
        <StackedBarChartIcon className="text-xs" />

        <Link href="/newcryptocurrencies">Trending</Link>
      </li>
      <li
        className="px-3 text-[#35AF6D] rounded-full text-xs font-bold "
        style={{ backgroundColor: "rgb(232 252 201)" }}
      >
        <StackedBarChartIcon className="text-xs" />

        <Link href="/newcryptocurrencies">Latest Listings</Link>
      </li>
      <li
        className="px-3 text-[#35AF6D] rounded-full text-xs font-bold "
        style={{ backgroundColor: "rgb(232 252 201)" }}
      >
        <StackedBarChartIcon className="text-xs" />

        <Link href="/gainers-losers">Gainers & Losers</Link>
      </li>
      <li
        className="px-3 text-[#35AF6D] rounded-full text-xs font-bold "
        style={{ backgroundColor: "rgb(232 252 201)" }}
      >
        <StackedBarChartIcon className="text-xs" />

        <Link href="/favourites">Favorites</Link>
      </li>

      <li>
        <select
          className="select select-success w-full max-w-xs select-xs"
          onChange={(event) => setPerPage(event.target.value)}
        >
          <option value={50} defaultChecked>
            Set Rows
          </option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>
      </li>
    </ul>
  );
};

export default Filters;
