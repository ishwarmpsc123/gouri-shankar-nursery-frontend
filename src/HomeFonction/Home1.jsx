
import plant1 from "../assets/plan.png";
import pot from "../assets/pot.png";
import diya from "../assets/diya.avif";
import soil from "../assets/soil.png";
import fertilizear from "../assets/fertilizear.png";
import seed from "../assets/seeds.png";
import tool from "../assets/tools.png";

import { Link } from "react-router-dom";

function Home1() {
  return (
    <div className="bg-[#F8F7F1]">

      {/* Top Benefits Section */}
      <div className="w-full min-h-[245px] bg-[#F8F7F1]">

        <div
          style={{ backgroundColor: "#FFFFFF" }}
          className="min-h-[190px] w-[1170px] rounded-[10px] mx-auto relative top-5 flex items-start justify-evenly py-5 shadow-md border border-[#E8EDE5]"
        >

          {/* Benefit 1 */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-[90px] h-[90px] rounded-full overflow-hidden">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-kTByJ76Tr4ZUwx0sBnKIJJPOSSjjJai5qLKW_hriPg&s=10"
                alt="Pre Fertilised Soil"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div className="w-[180px] text-center text-lg font-bold text-[#263D30]">
              90-Day Pre Fertilised Soil
            </div>
          </div>

          {/* Benefit 2 */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-[90px] h-[90px] rounded-full overflow-hidden">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUGsZek7sgCHx53VhKxUry1V0wZaL_noHvLzZKBLrfFg&s=10"
                alt="Arrives Healthy"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div className="w-[180px] text-center text-lg font-bold text-[#263D30]">
              Arrives Healthy
            </div>
          </div>

          {/* Benefit 3 */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-[90px] h-[90px] rounded-full overflow-hidden">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSED0domWqRjtigiob_qnd52wEx8aAd754Xba47eSsFUQ&s=10"
                alt="Free Replacement"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div className="w-[180px] text-center text-lg font-bold text-[#263D30]">
              Free Replacement
            </div>
          </div>

          {/* Benefit 4 */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-[75px] h-[75px] rounded-full overflow-hidden">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS2ox5zNKfPyvwx8s3_Sy7lCBhJiBdQY-2w1WRyfyTJg&s=10"
                alt="Free Plant Care Support"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div className="w-[180px] text-center text-lg font-bold text-[#263D30]">
              Free Plant Care Support
            </div>
          </div>

        </div>
      </div>

      {/* 7 Category Circles */}
      <div className="w-[1170px] h-[10px] bg-[#F8F7F1] mx-auto mt-2 flex items-start justify-evenly py-4">

        {/* Plants */}
        <Link to="/plants" className="flex flex-col items-center gap-3 group">
          <div className="w-[130px] h-[130px] rounded-full overflow-hidden shadow-lg shadow-[#DCE8D9] transition duration-500 group-hover:scale-110">
            <img src={plant1} alt="Plants" className="w-full h-full object-cover rounded-full" />
          </div>
          <div className="w-[130px] text-center text-sm font-bold text-[#263D30] group-hover:text-[#548B57]">
            Plants
          </div>
        </Link>

        {/* Pots */}
        <Link to="/pots" className="flex flex-col items-center gap-3 group">
          <div className="w-[130px] h-[130px] rounded-full overflow-hidden shadow-lg shadow-[#DCE8D9] transition duration-500 group-hover:scale-110">
            <img src={pot} alt="Pots" className="w-full h-full object-cover rounded-full" />
          </div>
          <div className="w-[130px] text-center text-sm font-bold text-[#263D30] group-hover:text-[#548B57]">
            Pots
          </div>
        </Link>

        {/* Soils */}
        <Link to="/fertilizers" className="flex flex-col items-center gap-3 group">
          <div className="w-[130px] h-[130px] rounded-full overflow-hidden shadow-lg shadow-[#DCE8D9] transition duration-500 group-hover:scale-110">
            <img src={soil} alt="Soils" className="w-full h-full object-cover rounded-full" />
          </div>
          <div className="w-[130px] text-center text-sm font-bold text-[#263D30] group-hover:text-[#548B57]">
            Soils
          </div>
        </Link>

        {/* Fertilizers */}
        <Link to="/fertilizers" className="flex flex-col items-center gap-3 group">
          <div className="w-[130px] h-[130px] rounded-full overflow-hidden shadow-lg shadow-[#DCE8D9] transition duration-500 group-hover:scale-110">
            <img src={fertilizear} alt="Fertilizers" className="w-full h-full object-cover rounded-full" />
          </div>
          <div className="w-[130px] text-center text-sm font-bold text-[#263D30] group-hover:text-[#548B57]">
            Fertilizers
          </div>
        </Link>

        {/* Seeds */}
        <Link to="/seeds" className="flex flex-col items-center gap-3 group">
          <div className="w-[130px] h-[130px] rounded-full overflow-hidden shadow-lg shadow-[#DCE8D9] transition duration-500 group-hover:scale-110">
            <img src={seed} alt="Seeds" className="w-full h-full object-cover rounded-full" />
          </div>
          <div className="w-[130px] text-center text-sm font-bold text-[#263D30] group-hover:text-[#548B57]">
            Seeds
          </div>
        </Link>

        {/* Garden Tools */}
        <Link to="/gardenTools" className="flex flex-col items-center gap-3 group">
          <div className="w-[130px] h-[130px] rounded-full overflow-hidden shadow-lg shadow-[#DCE8D9] transition duration-500 group-hover:scale-110">
            <img src={tool} alt="Garden Tools" className="w-full h-full object-cover rounded-full" />
          </div>
          <div className="w-[130px] text-center text-sm font-bold text-[#263D30] group-hover:text-[#548B57]">
            Garden Tools
          </div>
        </Link>

        {/* Pest Control */}
        <Link to="/pestControl" className="flex flex-col items-center gap-3 group">
          <div className="w-[130px] h-[130px] rounded-full overflow-hidden shadow-lg shadow-[#DCE8D9] transition duration-500 group-hover:scale-110">
            <img src={plant1} alt="Pest Control" className="w-full h-full object-cover rounded-full" />
          </div>
          <div className="w-[130px] text-center text-sm font-bold text-[#263D30] group-hover:text-[#548B57]">
            Pest Control
          </div>
        </Link>

      </div>

      {/* Bottom Image */}
      <img
        src={diya}
        alt="Nursery"
        className="w-full object-cover mt-50"
      />

    </div>
  );
}

export default Home1;
