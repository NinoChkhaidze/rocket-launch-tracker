import LaunchCard from "./LaunchCard";

function LaunchGrid({ launches }) {
  return (
    <ul className="grid">
      {launches.map((launch) => (
        <LaunchCard key={launch._id} launch={launch} />
      ))}
    </ul>
  );
}

export default LaunchGrid;
