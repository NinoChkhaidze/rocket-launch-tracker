// Shared block for loading, error and empty states.
function StateMessage({ title, children, isError = false }) {
  return (
    <div className="state" role={isError ? "alert" : "status"}>
      <h2>{title}</h2>
      {children}
    </div>
  );
}

export default StateMessage;
