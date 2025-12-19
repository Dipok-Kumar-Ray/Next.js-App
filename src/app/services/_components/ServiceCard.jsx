import React from "react";

export default function ServiceCArd({data}) {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{data.service_name}</h1>

      <img
        src={data.service_image}
        alt={data.service_name}
        className="w-full rounded-lg mb-4"
      />

      <p className="text-gray-700 text-lg">{data.service_description}</p>

      <p className="mt-4 text-sm text-gray-500">Service ID: {id}</p>
    </div>
  );
}
