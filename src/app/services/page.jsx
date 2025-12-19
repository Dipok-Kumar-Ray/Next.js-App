import Link from "next/link";
import React from "react";

export default function ServicesPage() {
  const data = [
    {
      _id: "1",
      service_name: "Web Development",
      service_image: "https://i.ibb.co.com/4wD5Czk3/download.jpg",
      service_description: "Building responsive and user-friendly websites.",
    },
    {
      _id: "2",
      service_name: "Graphic Design",
      service_image: "https://i.ibb.co.com/1G6NPJBP/download.jpg",
      service_description:
        "Creating visually appealing designs for branding and marketing.",
    },
    {
      _id: "3",
      service_name: "Digital Marketing",
      service_image: "https://i.ibb.co.com/Z6Tj00J4/download.jpg",
      service_description:
        "Promoting products or services online through various digital channels.",
    },
  ];
  return (
    <div>
      <p className="font-bold text-3xl">Services Page</p>

      {data.map((d) => (
        <div key={d._id}>
          <Link href={`/services/${d._id}`}>
            <img
              src={d.service_image}
              alt="service image"
              width={300}
              height={200}
            />
          </Link>
        </div>
      ))}
    </div>
  );
}
