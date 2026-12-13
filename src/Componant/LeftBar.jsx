
import { Link } from "react-router-dom";

import plant1 from "../assets/plan.png";
import pot from "../assets/pot.png";
import fertilizear from "../assets/fertilizear.png";
import seed from "../assets/seeds.png";
import tool from "../assets/tools.png";

const categories = [
  { name: "Plants", image: plant1, path: "/plants" },
  { name: "Pots", image: pot, path: "/pots" },
  { name: "Gardening Tools", image: tool, path: "/gardenTools" },
  { name: "Fertilizers", image: fertilizear, path: "/fertilizers" },
  { name: "Pest Control", image: plant1, path: "/pestControl" },
  { name: "Seeds", image: seed, path: "/seeds" },
];

function LeftBar() {
  return (
    <aside className="w-full bg-white rounded-xl border border-[#E8EDE5] shadow-sm p-4">

      <h2 className="text-sm font-bold text-[#244B35] text-center mb-5">
        Shop Categories
      </h2>

      <div className="flex flex-col items-center gap-5">

        {categories.map((category) => (
          <Link
            key={category.name}
            to={category.path}
            className="flex flex-col items-center gap-2 group w-full"
          >
            <div className="w-[85px] h-[85px] rounded-full overflow-hidden shadow-md shadow-[#DCE8D9] border border-[#E8EDE5] transition duration-300 group-hover:scale-110">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover rounded-full"
              />
            </div>

            <span className="text-sm font-bold text-[#263D30] text-center group-hover:text-[#548B57] transition">
              {category.name}
            </span>
          </Link>
        ))}

      </div>
    </aside>
  );
}

export default LeftBar;
