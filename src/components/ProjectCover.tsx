import { COVERS, type Cover, type CoverId } from "@/data/covers";

/** Project cover drawn as UI. Sizes follow the cover's own width (container units), see .pc in globals.css. */
export function ProjectCover({ id }: { id: CoverId }) {
  const c: Cover = COVERS[id];
  return (
    <div className="pc">
      <div className="pc-inner">
        <div className="pc-copy">
          {c.logo ? <img src={c.logo} alt={c.name} className="pc-logo" /> : <p className="pc-name">{c.name}</p>}
          <p className="pc-headline">{c.headline}</p>
          <p className="pc-sub">{c.sub}</p>
        </div>
        <div className={`pc-shot pc-${c.layout}`}>
          {c.topperVideo ? (
            <video src={c.topperVideo} poster={c.topper} className="pc-topper pc-topper-video" autoPlay muted loop playsInline aria-hidden />
          ) : (
            c.topper && <img src={c.topper} alt="" className="pc-topper" />
          )}
          {c.shots.map((src, i) => (
            <img key={src} src={src} alt={i === 0 ? c.alt : ""} className="pc-img" style={c.focus ? { objectPosition: c.focus } : undefined} />
          ))}
        </div>
      </div>
    </div>
  );
}
