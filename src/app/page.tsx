"use client";
import React from "react";

const products = [
  { id: 1, name: "Modern King Bed", price: "$550", img: "/bbbb.jpeg" },
  { id: 2, name: "Wooden Wardrobe", price: "$450", img: "/o.jpeg" },
  { id: 3, name: "Bedside Lamp", price: "$110", img: "/L.jpeg" },
];

const HomePage = () => {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <h1 className="text-4xl font-bold text-center text-purple-700 mb-8">
        Welcome to Bedroom Store
      </h1>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md p-4 text-center"
          >
            <img
              src={item.img}
              alt={item.name}
              className="w-40 h-40 mx-auto mb-4 rounded"
            />
            <h2 className="text-lg font-semibold">{item.name}</h2>
            <p className="text-gray-600">{item.price}</p>
            <button className="mt-3 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </main>
  );
};

export default HomePage;
