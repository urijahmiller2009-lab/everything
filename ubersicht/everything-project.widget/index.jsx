// Everything Project for Übersicht: one line from your notebook, a new one every 30 minutes.
// Reads the file the Everything Project Mac app keeps up to date (same idea as the Recomp widget).
import { css, run } from "uebersicht";

export const command = `cat "$HOME/Library/Application Support/Everything Project/lines.json" 2>/dev/null`;
export const refreshFrequency = 30 * 60 * 1000;

// Where it sits on the desktop. Change these to move it.
const POS = { left: "24px", bottom: "24px" };

export const initialState = { lines: [], i: 0 };

const slotIndex = (n) => {
  let h = Math.floor(Date.now() / (30 * 60 * 1000));
  h = ((h ^ 61) ^ (h >>> 16)) * 9;
  h = h ^ (h >>> 4);
  h = Math.imul(h, 0x27d4eb2d);
  h = h ^ (h >>> 15);
  return Math.abs(h) % n;
};

export const updateState = (event, prev) => {
  if (event.type === "NEXT") return { ...prev, i: prev.i + 1 };
  if (event.error || !event.output) return prev;
  try {
    const all = JSON.parse(event.output).lines || [];
    // Your own lines come up twice as often as the starters.
    const pool = [...all.filter((l) => l.mine), ...all];
    return { lines: pool, i: pool.length ? slotIndex(pool.length) : 0 };
  } catch (e) {
    return prev;
  }
};

const box = css`
  position: absolute;
  ${Object.entries(POS).map(([k, v]) => `${k}: ${v};`).join("\n  ")}
  width: 320px;
  padding: 16px 18px 14px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.82);
  color: #111;
  font-family: Inter, -apple-system, "SF Pro Text", sans-serif;
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.12);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  @media (prefers-color-scheme: dark) {
    background: rgba(18, 18, 18, 0.78);
    color: #eee;
  }
`;
const label = css`
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #4a7fc1;
  margin-bottom: 8px;
  display: flex;
  justify-content: space-between;
`;
const line = css`
  font-size: 17px;
  line-height: 1.4;
  font-weight: 500;
  cursor: pointer;
`;
const foot = css`
  margin-top: 12px;
  font-size: 12px;
  color: #888;
  display: flex;
  justify-content: space-between;
  span { cursor: pointer; }
  span:hover { color: #4a7fc1; }
`;

export const render = ({ lines, i }, dispatch) => {
  if (!lines.length) {
    return (
      <div className={box}>
        <div className={label}><span>Everything Project</span></div>
        <div className={line} onClick={() => run('open -a "Everything Project"')}>
          Open the Everything Project app once to load your lines.
        </div>
      </div>
    );
  }
  const l = lines[i % lines.length];
  return (
    <div className={box}>
      <div className={label}>
        <span>Everything Project</span>
        <span style={{ color: "#888" }}>{l.section}</span>
      </div>
      <div className={line} onClick={() => dispatch({ type: "NEXT" })}>{l.text}</div>
      <div className={foot}>
        <span onClick={() => dispatch({ type: "NEXT" })}>Next line</span>
        <span onClick={() => run('open -a "Everything Project"')}>Open app</span>
      </div>
    </div>
  );
};
