"use client";
import { useParams } from "next/navigation";

// export default function ServiceDetailPage({params}) {
// const data = [
//   {
//     _id: "1",
//     service_name: "Web Development",
//     service_image: "https://i.ibb.co/4wD5Czk3/download.jpg",
//     service_description: "Building responsive and user-friendly websites.",
//   },
//   {
//     _id: "2",
//     service_name: "Graphic Design",
//     service_image: "https://i.ibb.co/1G6NPJBP/download.jpg",
//     service_description:
//       "Creating visually appealing designs for branding and marketing.",
//   },
//   {
//     _id: "3",
//     service_name: "Digital Marketing",
//     service_image: "https://i.ibb.co/Z6Tj00J4/download.jpg",
//     service_description:
//       "Promoting products or services online through various digital channels.",
//   },
// ]

//     const id = params.id;
//     const singleData = data.find((d) => d._id === id);

//      if (!singleData) {
//     return <p>Service not found</p>
//   }

//   return (
//  <div>
//       <h1>Service Detail Page</h1>
//       <p>ID: {id}</p>
//       <h2>{singleData.service_name}</h2>
//       <p>{singleData.service_description}</p>
//       <img src={singleData.service_image} alt="service image" />
//     </div>
//   )
// }

// app/service/[id]/page.jsx

export default function ServiceDetailPage({}) {
  const param = useParams();

  const services = [
    {
      _id: "1",
      service_name: "Web Development",
      service_image: "https://i.ibb.co/4wD5Czk3/download.jpg",
      service_description: "Building responsive and user-friendly websites.",
    },
    {
      _id: "2",
      service_name: "Graphic Design",
      service_image: "https://i.ibb.co/1G6NPJBP/download.jpg",
      service_description:
        "Creating visually appealing designs for branding and marketing.",
    },
    {
      _id: "3",
      service_name: "Digital Marketing",
      service_image: "https://i.ibb.co/Z6Tj00J4/download.jpg",
      service_description:
        "Promoting products or services online through various digital channels.",
    },
  ];

  const id = param.id;
  const service = services.find((s) => s._id == id);

  console.log(id);

  //  Safety check
  if (!service) {
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold text-red-600">Service Not Found</h1>
        <p className="mt-2">The service you are looking for does not exist.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{service.service_name}</h1>

      <p className="mt-4 text-sm text-gray-500">Service ID: {id}</p>
      <img
        src={service.service_image}
        alt={service.service_name}
        className="w-full rounded-lg mb-4"
      />

      <p className="text-gray-700 text-lg">{service.service_description}</p>
    </div>
  );
}
