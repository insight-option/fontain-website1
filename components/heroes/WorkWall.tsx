/**
 * Showpiece of the work page: three columns of posters from our own ad videos, drifting up and
 * down behind the copy and leaning a few degrees. It fills the far half of the panel from lg up
 * and the bottom of it on a phone. Decorative: the same videos are listed, with names, right below.
 */
export default function WorkWall({ columns }: { columns: string[][] }) {
  return (
    <div className="work-wall" aria-hidden="true">
      <div className="work-wall-lean">
        {columns.map((col, c) => (
          <div key={c} className="work-wall-col">
            {/* The list four times over: the track slides by one of the four, so it loops without a
                seam and still covers the panel above and below at both ends of the loop */}
            <div className="work-wall-track">
              {[...col, ...col, ...col, ...col].map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={i}
                  src={src}
                  alt=""
                  width={360}
                  height={640}
                  decoding="async"
                  fetchPriority="low"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
