
import React from "react";
import { FaArrowRight, FaClock, FaBusAlt, FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router";

const TicketCard = ({ ticket }) => {
  const {
    title,
    image,
    departure,
    from,
    to,
    price,
    quantity,
    selectedPerks,
    transportType,
    _id,
  } = ticket;

  return (
    <div className="w-full  rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all ">

      {/* Header Image */}
      <div className="">
        <img
          src={image}
          alt={title}
          className="w-full h-56 object-cover"
        />

        {/* Gradient Overlay */}
     

        {/* Title Over Image */}
        
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
<h2 className=" text-2xl  font-semibold  drop-shadow-md">
          {title}
        </h2>
        {/* Route */}
        <div className="flex items-center justify-between text-lg font-semibold ">
          <span>{from}</span>
          <FaArrowRight className="text-blue-500 text-xl" />
          <span>{to}</span>
        </div>

        {/* Transport Type */}
        <div className="flex items-center gap-2  px-3 py-1 rounded-full w-fit">
          <FaBusAlt className="text-green-500" />
          <span className="font-medium">{transportType}</span>
        </div>

        {/* Price + Available Seats */}
        <div className="flex items-center justify-between">
          <p className="text-xl font-bold text-green-600 tracking-wide">
            ৳ {price}
            <span className="text-sm  font-medium"> / ticket</span>
          </p>

          <p className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">
            {quantity} seats left
          </p>
        </div>

        {/* Perks */}
        <div>
          <p className="text-sm font-semibold  mb-2">Included Perks:</p>
          <div className="flex flex-wrap gap-2">
            {selectedPerks?.map((perk, i) => (
              <span
                key={i}
                className="flex items-center gap-1 text-sm bg-green-50 border border-green-200 text-green-700 px-3 py-1 rounded-full"
              >
                <FaCheckCircle className="text-green-500" /> {perk}
              </span>
            ))}
          </div>
        </div>

        {/* Departure */}
        <div className="flex items-center gap-2 text-gray-600">
          <FaClock className="text-blue-500 text-lg" />
          <p className="font-medium">{departure}</p>
        </div>

        {/* Button */}
        <Link
          to={`/ticket-details/${_id}`}
          className="block text-center btn-primary"
        >
          See Details
        </Link>

      </div>
    </div>
  );
};

export default TicketCard;

