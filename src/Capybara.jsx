import cap1 from "./assets/capy-1.svg";
import cap2 from "./assets/capy-2.svg";
import cap3 from "./assets/capy-3.svg";

const SPRITES = [cap1, cap2, cap3];

export function capyStage(wet, fx) {
  if (fx === "rain") return "rain";
  if (fx === "shake") return "shake";
  if (fx === "dry") return "drying";
  if (fx === "dance") return "dance";
  if (wet) return "wet";
  return "idle";
}

function Capybara({ speaker = 0, wet = false, dancing = false, drying = false, hop = false, dir = 1 }) {
  return (
    <div
      key={speaker}
      className={`capy-sprite from-${dir === 1 ? "right" : "left"} ${hop ? "is-hop" : ""}`}
      style={{ "--slide-in": `${dir * 150}px` }}
    >
      <div className="capy-shadow" />
      <img
        className={`capy-img ${wet ? "is-wet" : ""}`}
        src={SPRITES[speaker % 3]}
        alt="a very cute capybara saying don't press the button"
        draggable="false"
      />

      {wet && (
        <div className="wet-fx" aria-hidden="true">
          <span className="drip" style={{ left: "22%" }} />
          <span className="drip drip--2" style={{ left: "58%" }} />
          <span className="drip drip--3" style={{ left: "78%" }} />
          <span className="blip" style={{ left: "30%", top: "22%" }} />
          <span className="blip blip--2" style={{ left: "68%", top: "30%" }} />
          <span className="blip blip--3" style={{ left: "48%", top: "40%" }} />
        </div>
      )}

      {drying && (
        <div className="steam-fx" aria-hidden="true">
          <span className="puff" />
          <span className="puff puff--2" />
          <span className="puff puff--3" />
        </div>
      )}

      {dancing && (
        <div className="notes-fx" aria-hidden="true">
          <span className="note note--1">♪</span>
          <span className="note note--2">♫</span>
          <span className="note note--3">♪</span>
        </div>
      )}
    </div>
  );
}

export default Capybara;