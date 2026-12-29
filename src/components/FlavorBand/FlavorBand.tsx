import Marquee from "../reactbits/Marquee";
import { PIZZAS } from "../../data/site";
import "./FlavorBand.css";

const FLAVORS = [...PIZZAS.map((pizza) => pizza.name), "Massa 48h", "Forno a lenha"];

export default function FlavorBand() {
  return (
    <div className="flavor-band">
      <Marquee speed={64} gap={30} fade={false} pauseOnHover={false}>
        {FLAVORS.map((flavor) => (
          <span className="flavor-band__item" key={flavor}>
            {flavor}
            <svg
              className="flavor-band__star"
              viewBox="0 0 24 24"
              width="13"
              height="13"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                d="M12 0c.6 6.6 4.8 10.8 12 12-7.2 1.2-11.4 5.4-12 12-.6-6.6-4.8-10.8-12-12C7.2 10.8 11.4 6.6 12 0Z"
              />
            </svg>
          </span>
        ))}
      </Marquee>
    </div>
  );
}
