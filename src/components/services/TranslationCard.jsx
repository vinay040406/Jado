import { TRANSLATION_DATA } from "../../utils/Helper";
import Icons from "../common/Icons";

const TranslationCard = () => {
  return TRANSLATION_DATA.map((card, index) => (
    <div
      key={index}
      className="p-6 flex group flex-col gap-12 max-w-91 w-full rounded-3xl border border-[#1D1F261F] hover:shadow-[-10px_0_50px_0_rgba(0,0,0,0.06)] hover:border-transparent duration-300 ease-in-out transition-all "
    >
      <div className="flex gap-5 flex-col">
        <Icons icon={card.svg} pathClass={"group-hover:fill-[#EF2D00]"} />
        <h2 className="md:whitespace-nowrap font-semibold">{card.heading}</h2>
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
