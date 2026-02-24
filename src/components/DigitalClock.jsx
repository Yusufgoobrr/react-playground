import { useState, useEffect, useRef } from "react";
import "../clock.css";
function FlipDigit({ value }) {
  const [display, setDisplay] = useState(value);
  const [flipping, setFlipping] = useState(false);
  const prevRef = useRef(value);

  useEffect(() => {
    if (value !== prevRef.current) {
      setFlipping(true);
      const mid = setTimeout(() => setDisplay(value), 225);
      const end = setTimeout(() => setFlipping(false), 450);
      prevRef.current = value;
      return () => {
        clearTimeout(mid);
        clearTimeout(end);
      };
    }
  }, [value]);

  return (
    <div className="flip-card">
      <div className={`flip-card-inner${flipping ? " flipping" : ""}`}>
        <div className="card-face">
          <span className="digit-text">{display}</span>
        </div>
      </div>
    </div>
  );
}

function SegmentGroup({ value, label }) {
  return (
    <div>
      <div className="segment-group">
        <FlipDigit value={value[0]} />
        <FlipDigit value={value[1]} />
      </div>
      <div className="segment-label">{label}</div>
    </div>
  );
}

export default function DigitalClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n) => String(n).padStart(2, "0");
  let h = time.getHours();
  const meridiem = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;

  return (
    <div className="clock-wrapper">
      <SegmentGroup value={pad(h)} label="HRS" />
      <div className="separator">
        <span />
        <span />
      </div>
      <SegmentGroup value={pad(time.getMinutes())} label="MIN" />
      <div className="separator">
        <span />
        <span />
      </div>
      <SegmentGroup value={pad(time.getSeconds())} label="SEC" />
      <div className={`meridiem-block ${meridiem.toLowerCase()}`}>
        {meridiem}
      </div>
    </div>
  );
}
