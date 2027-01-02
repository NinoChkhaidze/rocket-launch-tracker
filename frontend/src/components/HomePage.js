/*
Name: Nino Chkhaidze
CUD Node.js Data using React.js
Date: November 20, 2026
*/

import { useEffect, useRef, useState } from "react";
import Hero from "./Hero";
import SearchFilters from "./SearchFilters";
import LaunchGrid from "./LaunchGrid";
import Pagination from "./Pagination";
import StateMessage from "./StateMessage";
import LaunchesDataService from "../service/launchesDataService";

const noFilters = { name: "", year: "", rocket: "", result: "", company: "" };
const noOptions = { year: [], rocket: [], result: [], company: [] };

function HomePage() {
  const [launches, setLaunches] = useState([]);
  const [total, setTotal] = useState(0);
  const [options, setOptions] = useState(noOptions);
  const [status, setStatus] = useState("loading");
  const [filters, setFilters] = useState(noFilters);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [perPage, setPerPage] = useState(6);
  const [attempt, setAttempt] = useState(0);
  const resultsRef = useRef(null);
  const { year, rocket, result, company } = filters;

  // Search only after typing has paused for 300 ms.
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(filters.name.trim());
      setPage(0);
    }, 300);
    return () => clearTimeout(timer);
  }, [filters.name]);

  useEffect(() => {
    LaunchesDataService.getFilters()
      .then((response) => setOptions(response.data))
      .catch((error) => console.error("Error retrieving filters:", error));
  }, [attempt]);

  useEffect(() => {
    // Set when a newer request starts, so a late reply is ignored.
    let outdated = false;
    LaunchesDataService.getAll({
      page, itemsPerPage: perPage, name: search, year, rocket, status: result, company,
    })
      .then((response) => {
        if (outdated) return;
        setLaunches(response.data.launches);
        setTotal(response.data.total_results);
        setStatus("ready");
      })
      .catch((error) => {
        if (outdated) return;
        console.error("Error retrieving launches:", error);
        setStatus("error");
      });
    return () => {
      outdated = true;
    };
  }, [page, perPage, search, year, rocket, result, company, attempt]);

  const pageCount = Math.max(1, Math.ceil(total / perPage));

  const retry = () => {
    setStatus("loading");
    setAttempt(attempt + 1);
  };

  // Any change to the dropdowns goes back to the first page.
  const applyFilters = (newFilters) => {
    setFilters(newFilters);
    setPage(0);
  };

  // Clears the search right away, without the typing delay.
  const showAll = () => {
    applyFilters(noFilters);
    setSearch("");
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
          onChange={(key, value) => {
            // The search resets the page in its timer, after the typing delay.
            if (key === "name") setFilters({ ...filters, name: value });
            else applyFilters({ ...filters, [key]: value });
          }}
          onClear={showAll}
        />

        {status === "loading" && (
          <StateMessage title="Loading launches…">
            <p>The server can take up to a minute to wake up.</p>
          </StateMessage>
        )}

        {status === "error" && (
          <StateMessage title="Could not load launches" isError>
            <p>Check your connection and try again.</p>
            <button type="button" className="button" onClick={retry}>Try again</button>
          </StateMessage>
        )}

        {status === "ready" && total === 0 && (
          <StateMessage title="No launches found">
            <p>Try a different search or remove a filter.</p>
            <button type="button" className="button" onClick={showAll}>Show all</button>
          </StateMessage>
        )}

        {status === "ready" && total > 0 && (
          <>
            <LaunchGrid launches={launches} />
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
