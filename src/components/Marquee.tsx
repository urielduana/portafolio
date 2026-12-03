import { marqueeText } from "../data/profile";

export default function Marquee() {
  return (
    <div className="band">
      <div className="marquee" aria-hidden="true">
        <span>{marqueeText}</span>
        <span>{marqueeText}</span>
      </div>
    </div>
  );
}
