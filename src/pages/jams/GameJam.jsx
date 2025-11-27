import React from "react";
import JamsCalendarModern from "../../components/GameJamsCalendar"; // calendário com DaisyUI

const featuredJams = [
  {
    title: "Secret Santa Jam 2025",
    url: "/jam/secret-santa-2025",
    description: "A game jam where your secret Santa makes a game based on your letter",
    host: { name: "Sheepolution", url: "[https://sheepolution.itch.io](https://sheepolution.itch.io)" },
    image: "[https://cdn.pixabay.com/photo/2016/03/31/19/56/video-1295356_1280.png](https://cdn.pixabay.com/photo/2016/03/31/19/56/video-1295356_1280.png)",
    startsIn: "8 days",
    duration: "16 days",
    joined: 191,
  },
  {
    title: "🍯Devs That Jam 36-hour Challenge #20",
    url: "/jam/dtj36-20",
    description: "Make a game in 36 hours based off a theme chosen by the DevsThatJam community!",
    host: { name: "Devs That Jam", url: "[https://devsthatjam.itch.io](https://devsthatjam.itch.io)" },
    image: "[https://cdn.pixabay.com/photo/2015/09/18/18/23/video-940593_1280.png](https://cdn.pixabay.com/photo/2015/09/18/18/23/video-940593_1280.png)",
    startsIn: "a day",
    duration: "1 day",
    joined: 317,
    ranked: true,
  },
  {
    title: "Winter Visual Novel Jam 2025",
    url: "/jam/winter-vn-jam-2025",
    description: "Make a winter-themed visual novel in December!",
    host: { name: "Crystal Game Works", url: "[https://crystalgameworks.itch.io](https://crystalgameworks.itch.io)" },
    image: "[https://cdn.pixabay.com/photo/2016/03/31/19/56/video-1295357_1280.png](https://cdn.pixabay.com/photo/2016/03/31/19/56/video-1295357_1280.png)",
    startsIn: "3 days",
    duration: "30 days",
    joined: 456,
  },
];

export default function GameJamsPage() {
  return (<div className="min-h-screen bg-base-100 p-6 lg:p-12">
    {/* Header */} <section className="flex flex-col lg:flex-row justify-between items-start mb-8 gap-6"> <div className="max-w-xl"> <h2 className="text-4xl font-extrabold mb-3">Game Jams on itch.io</h2> <p className="text-gray-600 text-lg">
      itch.io is a platform for hosting and participating in game jams online. Anyone can instantly create and host a jam. <strong>503,754 games</strong> have been created for jams hosted on itch.io. </p> </div> <div className="flex flex-col gap-3 lg:items-end"> <a href="#" className="btn btn-primary btn-lg">Host a Jam</a> <a href="#" className="text-blue-600 hover:underline">Manage your submissions and jams</a> </div> </section>


    {/* Destaque para criar ou explorar jams */}
    <section className="jams_footer bg-base-200 rounded-xl p-6 mb-12 text-center">
      <h3 className="text-2xl font-semibold mb-3">Don't see something you like?</h3>
      <p className="text-gray-600 mb-2">
        <a href="#" className="btn btn-primary mr-3">Host Your Own Jam</a>
        <a href="#" className="btn btn-outline">Explore All Jams</a>
      </p>
    </section>

    {/* Featured Jams */}
    <section className="mb-12">
      <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
        <span className="text-yellow-500">★</span> Featured Jams
      </h3>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {featuredJams.map((jam, idx) => (
          <div key={idx} className="card bg-base-100 shadow-md hover:shadow-xl transition rounded-xl overflow-hidden">
            <figure className="h-48 overflow-hidden">
              <img
                src={jam.image}
                alt={jam.title}
                className="w-full h-full object-cover transition-transform hover:scale-105"
              />
            </figure>
            <div className="card-body p-5 flex flex-col gap-2">
              <h3 className="card-title text-lg flex items-center gap-2">
                <a href={jam.url} className="hover:underline">{jam.title}</a>
                {jam.ranked && <span className="badge badge-warning">Ranked</span>}
              </h3>
              <p className="text-gray-600 text-sm">{jam.description}</p>
              <p className="text-xs text-gray-500">
                Hosted by <a href={jam.host.url} className="text-blue-600 hover:underline">{jam.host.name}</a>
              </p>
              <div className="flex justify-between items-center mt-2 text-xs text-gray-500">
                <span>Starts in <strong>{jam.startsIn}</strong></span>
                <span>Lasts {jam.duration}</span>
              </div>
              <div className="mt-2 text-sm text-gray-600 flex items-center gap-2">
                <span>{jam.joined} joined</span>
                {jam.ranked && <span className="badge badge-outline badge-warning">Top</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Modern Calendar */}
    <JamsCalendarModern />
  </div>


  );
}
