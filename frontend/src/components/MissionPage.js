/*
Name: Nino Chkhaidze
CUD Node.js Data using React.js
*/

import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Photo from "./Photo";
import StatusTag from "./StatusTag";
import StateMessage from "./StateMessage";
import CommentsPanel from "./CommentsPanel";
import LaunchesDataService from "../service/launchesDataService";
import { formatDateTime, getCompany, getMissionName, getRocket, getSite } from "../utils/launches";

// A list of label/value pairs that skips any pair without a value.
function Facts({ items, className }) {
  return (
    <dl className={className}>
      {items.filter(([, value]) => value).map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function MissionPage({ user }) {
  const { id } = useParams();
  const [launch, setLaunch] = useState(null);
  const [status, setStatus] = useState("loading");

  const loadLaunch = useCallback(() => {
    setStatus("loading");
    LaunchesDataService.get(id)
      .then((response) => {
        setLaunch(response.data);
        setStatus("ready");
      })
      .catch((error) => {
        console.error("Error retrieving launch:", error);
        setStatus(error.response?.status === 404 ? "missing" : "error");
      });
  }, [id]);

  useEffect(() => {
    loadLaunch();
  }, [loadLaunch]);

  const deleteComment = (commentId) =>
    LaunchesDataService.deleteComment(commentId, user.id).then(() => {
      setLaunch((current) => ({
        ...current,
        comments: current.comments.filter((comment) => comment._id !== commentId),
      }));
    });

  if (status !== "ready") {
    return (
      <main className="container page">
        {status === "loading" && <StateMessage title="Loading mission…" />}
        {status === "missing" && (
          <StateMessage title="Launch not found" isError>
            <Link to="/launches">Back to launches</Link>
          </StateMessage>
        )}
        {status === "error" && (
          <StateMessage title="Could not load this mission" isError>
            <button type="button" className="button" onClick={loadLaunch}>Try again</button>
          </StateMessage>
        )}
      </main>
    );
  }

  const name = getMissionName(launch);
  const date = formatDateTime(launch.net);
  const description = launch.mission?.description;

  return (
    <main>
      <div className="banner">
        <Photo src={launch.image} alt={launch.name || name} className="banner__photo" />
        <div className="container banner__content">
          <h1>{name}</h1>
        </div>
      </div>

      <div className="container">
        <Facts
          className="keyfacts"
          items={[
            ["Date", date && <time className="date" dateTime={launch.net}>{date}</time>],
            ["Rocket", getRocket(launch)],
            ["Launch site", getSite(launch)],
            ["Result", launch.status?.name && <StatusTag status={launch.status} />],
          ]}
        />

        <div className="mission">
          <section aria-labelledby="story-title">
            <h2 id="story-title">Mission story</h2>
            {description ? (
              <p className="mission__story">{description}</p>
            ) : (
              <p>No mission story for this launch.</p>
            )}
            <Facts
              className="details"
              items={[
                ["Provider", getCompany(launch)],
                ["Orbit", launch.mission?.orbit?.name],
                ["Launch", launch.name],
              ]}
            />
          </section>

          <CommentsPanel
            launchId={id}
            comments={launch.comments || []}
            user={user}
            onDelete={deleteComment}
          />
        </div>
      </div>
    </main>
  );
}

export default MissionPage;
