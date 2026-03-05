import React from "react";
import { TranslationData } from "../../utils/Helper";

const TranslationCard = () => {
  return TranslationData.map((card, index) => (
    <div
      key={index}
      className="p-6 flex flex-col gap-12 max-w-91 w-full rounded-3xl border border-[#1D1F261F] hover:shadow-[-10px_0_50px_0_rgba(0,0,0,0.06)] hover:border-transparent duration-300 ease-in-out transition-all "
    >
      <div className="flex gap-5 flex-col">
        {card.svg}
        <h2 className="whitespace-nowrap font-semibold">{card.heading}</h2>
        <div className="flex  gap-2 flex-wrap">
          {card.infos.map((info, index) => (
            <span
              key={index}
              className="text-xs font-semibold px-4 py-2 whitespace-nowrap border border-[#1D1F261F] rounded-full"
            >
              {info}
            </span>
          ))}
        </div>
      </div>

      <p>{card.desc}</p>
    </div>
  ));
};

export default TranslationCard;
