import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Photo from "./Photo";
import StatusTag from "./StatusTag";
import { formatDate, getMissionName, getRocket, getSite } from "../utils/launches";

// True once the element has scrolled into view. CSS then fades it in
// (and ignores the fade for people who prefer reduced motion).
function useFadeIn() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function LaunchCard({ launch }) {
  const [ref, visible] = useFadeIn();
  const mission = getMissionName(launch);
  const rocket = getRocket(launch);
  const date = formatDate(launch.net);
  const site = getSite(launch);

  return (
    <li ref={ref} className={`fade ${visible ? "fade--in" : ""}`}>
      <article className="card">
        <div className="card__media">
          <Photo src={launch.image} alt={launch.name || mission} loading="lazy" />
        </div>
        <div className="card__body">
          <StatusTag status={launch.status} />
          <h3 className="card__title">
            {/* The link is stretched over the whole card in CSS. */}
            <Link to={`/launches/${launch._id}`}>{mission || "View launch"}</Link>
          </h3>
          {rocket && <p>{rocket}</p>}
          {date && <p className="date"><time dateTime={launch.net}>{date}</time></p>}
          {site && <p>{site}</p>}
        </div>
      </article>
    </li>
  );
}

export default LaunchCard;
