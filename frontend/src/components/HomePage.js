/*
Name: Nino Chkhaidze
CUD Node.js Data using React.js
Date: November 20, 2026
*/

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Hero from "./Hero";
import SearchFilters from "./SearchFilters";
import LaunchGrid from "./LaunchGrid";
import Pagination from "./Pagination";
import StateMessage from "./StateMessage";
import LaunchesDataService from "../service/launchesDataService";
import { getCompany, getResult, getRocket, getYear, uniqueValues } from "../utils/launches";

// The API cannot filter by year and matches one page at a time,
// so load the whole (small) data set once and filter it here.
const ALL_LAUNCHES = 1000;
const noFilters = { name: "", year: "", rocket: "", result: "", company: "" };
const getters = { year: getYear, rocket: getRocket, result: getResult, company: getCompany };

function HomePage() {
  const [launches, setLaunches] = useState([]);
  const [status, setStatus] = useState("loading");
  const [filters, setFilters] = useState(noFilters);
  const [page, setPage] = useState(0);
  const [perPage, setPerPage] = useState(6);
  const resultsRef = useRef(null);

  const loadLaunches = useCallback(() => {
    setStatus("loading");
    LaunchesDataService.getAll(0, ALL_LAUNCHES)
      .then((response) => {
        setLaunches(response.data.launches || []);
        setStatus("ready");
      })
      .catch((error) => {
        console.error("Error retrieving launches:", error);
        setStatus("error");
      });
  }, []);

  useEffect(() => {
    loadLaunches();
  }, [loadLaunches]);

  const options = useMemo(
    () => Object.fromEntries(
      Object.entries(getters).map(([key, getter]) => [key, uniqueValues(launches, getter)])
    ),
    [launches]
  );

  const search = filters.name.trim().toLowerCase();
  const matches = launches.filter(
    (launch) =>
      (launch.name || "").toLowerCase().includes(search) &&
      Object.entries(getters).every(
        ([key, getter]) => !filters[key] || getter(launch) === filters[key]
      )
  );
  const pageCount = Math.max(1, Math.ceil(matches.length / perPage));
  const visible = matches.slice(page * perPage, (page + 1) * perPage);

  // Any change to the filters goes back to the first page.
  const applyFilters = (newFilters) => {
    setFilters(newFilters);
    setPage(0);
  };

  const browse = () => {
    resultsRef.current.scrollIntoView();
    resultsRef.current.focus({ preventScroll: true });
  };

  return (
    <>
      <Hero onBrowse={browse} />
      <main className="container launches" ref={resultsRef} tabIndex={-1} aria-labelledby="launches-title">
        <h2 id="launches-title" className="visually-hidden">Launches</h2>
        <SearchFilters
          filters={filters}
          options={options}
          onChange={(key, value) => applyFilters({ ...filters, [key]: value })}
          onClear={() => applyFilters(noFilters)}
        />

        {status === "loading" && (
          <StateMessage title="Loading launches…">
            <p>The server can take up to a minute to wake up.</p>
          </StateMessage>
        )}

        {status === "error" && (
          <StateMessage title="Could not load launches" isError>
            <p>Check your connection and try again.</p>
            <button type="button" className="button" onClick={loadLaunches}>Try again</button>
          </StateMessage>
        )}

        {status === "ready" && matches.length === 0 && (
          <StateMessage title="No launches found">
            <p>Try a different search or remove a filter.</p>
            <button type="button" className="button" onClick={() => applyFilters(noFilters)}>Show all</button>
          </StateMessage>
        )}

        {status === "ready" && matches.length > 0 && (
          <>
            <LaunchGrid launches={visible} />
            <Pagination
              page={page}
              pageCount={pageCount}
              perPage={perPage}
              onPageChange={setPage}
              onPerPageChange={(value) => {
                setPerPage(value);
                setPage(0);
              }}
            />
          </>
        )}
      </main>
    </>
  );
}

export default HomePage;
