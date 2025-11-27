import React, { useState } from "react";
import dayjs from "dayjs";
import "dayjs/locale/en";
import { motion } from "framer-motion";

const jams = [
    {
        title: "Secret Santa Jam 2025",
        url: "/jam/secret-santa-2025",
        start: "2025-12-10",
        end: "2025-12-26",
        featured: true,
        ranked: false,
        joined: 191,
        description: "A game jam where your secret Santa makes a game based on your letter",
        host: { name: "Sheepolution", url: "[https://sheepolution.itch.io](https://sheepolution.itch.io)" },
        image: "[https://cdn.pixabay.com/photo/2016/03/31/19/56/video-1295356_1280.png](https://cdn.pixabay.com/photo/2016/03/31/19/56/video-1295356_1280.png)"
    },
    {
        title: "🍯Devs That Jam 36-hour Challenge #20",
        url: "/jam/dtj36-20",
        start: "2025-12-01",
        end: "2025-12-02",
        featured: false,
        ranked: true,
        joined: 317,
        description: "Make a game in 36 hours based off a theme chosen by the DevsThatJam community!",
        host: { name: "Devs That Jam", url: "[https://devsthatjam.itch.io](https://devsthatjam.itch.io)" },
        image: "[https://cdn.pixabay.com/photo/2015/09/18/18/23/video-940593_1280.png](https://cdn.pixabay.com/photo/2015/09/18/18/23/video-940593_1280.png)"
    },
    {
        title: "Winter Visual Novel Jam 2025",
        url: "/jam/winter-vn-jam-2025",
        start: "2025-12-05",
        end: "2026-01-04",
        featured: false,
        ranked: false,
        joined: 456,
        description: "Make a winter-themed visual novel in December!",
        host: { name: "Crystal Game Works", url: "[https://crystalgameworks.itch.io](https://crystalgameworks.itch.io)" },
        image: "[https://cdn.pixabay.com/photo/2016/03/31/19/56/video-1295357_1280.png](https://cdn.pixabay.com/photo/2016/03/31/19/56/video-1295357_1280.png)"
    },
];

// Função para definir cores do DaisyUI
function getJamColor(joined) {
    if (joined > 400) return "bg-error text-white"; // vermelho
    if (joined > 200) return "bg-warning text-white"; // laranja
    if (joined > 100) return "bg-accent text-white"; // amarelo
    return "bg-primary text-white"; // azul
}

function getDaysInMonth(year, month) {
    return Array.from({ length: dayjs(`${year}-${month}-01`).daysInMonth() }, (_, i) => i + 1);
}

export default function JamsCalendarModern() {
    const [currentMonth, setCurrentMonth] = useState(dayjs().month() + 1);
    const [currentYear, setCurrentYear] = useState(dayjs().year());
    const [selectedJam, setSelectedJam] = useState(null);

    const days = getDaysInMonth(currentYear, currentMonth);

    const jamsByDay = days.map((day) => {
        const dateStr = dayjs(`${currentYear}-${currentMonth}-${day}`).format("YYYY-MM-DD");
        return jams.filter(
            (j) =>
                dayjs(j.start).isBefore(dayjs(dateStr).add(1, "day")) &&
                dayjs(j.end).isAfter(dayjs(dateStr).subtract(1, "day"))
        );
    });

    const monthName = dayjs(`${currentYear}-${currentMonth}-01`).format("MMMM");

    return (<div className="mt-12 p-4 lg:p-8 bg-base-200 rounded-xl shadow-lg relative">
        {/* Header e navegação */} <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4"> <h3 className="text-3xl font-bold">{monthName} {currentYear} Jams Calendar</h3> <div className="flex gap-2">
            <button
                onClick={() => setCurrentMonth(currentMonth === 1 ? 12 : currentMonth - 1)}
                className="btn btn-outline btn-sm"
            >
                ← Previous </button>
            <button
                onClick={() => setCurrentMonth(currentMonth === 12 ? 1 : currentMonth + 1)}
                className="btn btn-outline btn-sm"
            >
                Next → </button> </div> </div>


        {/* Dias da semana */}
        <div className="grid grid-cols-7 gap-2 text-gray-500 font-semibold mb-2 text-center text-sm">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                <div key={d} className="py-1">{d}</div>
            ))}
        </div>

        {/* Grid de dias */}
        {/* Grid de dias */}
        <div className="grid grid-cols-1 sm:grid-cols-7 gap-3">
            {days.map((day, idx) => (
                <div key={idx} className="bg-base-100 rounded-lg min-h-[90px] p-2 flex flex-col gap-1 shadow-sm hover:shadow-md transition">
                    <span className="font-semibold text-gray-700">{day}</span>
                    <div className="flex flex-row sm:flex-col gap-1 overflow-x-auto sm:overflow-x-visible">
                        {jamsByDay[idx].map((jam, jdx) => (
                            <motion.div
                                key={jdx}
                                onClick={() => setSelectedJam(jam)}
                                whileHover={{ scale: 1.05 }}
                                className={`badge flex-shrink-0 px-2 py-1 rounded-md cursor-pointer text-xs break-words truncate max-w-full ${getJamColor(jam.joined)}`}
                                title={`${jam.title} (${dayjs(jam.start).format("MMM D")} - ${dayjs(jam.end).format("MMM D")}) • ${jam.joined} joined`}
                            >
                                {jam.title.length > 25 ? jam.title.slice(0, 22) + "…" : jam.title} • {jam.joined}
                            </motion.div>
                        ))}
                    </div>
                </div>
            ))}
        </div>


        {/* Modal de pré-visualização */}
        {selectedJam && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-base-100 rounded-xl shadow-xl max-w-md w-full overflow-hidden">
                    <img src={selectedJam.image} alt={selectedJam.title} className="w-full h-48 object-cover" />
                    <div className="p-5 flex flex-col gap-3">
                        <h3 className="text-xl font-bold">{selectedJam.title}</h3>
                        <p className="text-gray-600 text-sm">{selectedJam.description}</p>
                        <p className="text-xs text-gray-500">
                            Hosted by <a href={selectedJam.host.url} className="text-blue-600 hover:underline">{selectedJam.host.name}</a>
                        </p>
                        <p className="text-sm text-gray-700">{selectedJam.joined} participants</p>
                        <div className="flex justify-end gap-2 mt-3">
                            <button
                                onClick={() => setSelectedJam(null)}
                                className="btn btn-outline btn-sm"
                            >
                                Close
                            </button>
                            <a
                                href={selectedJam.url}
                                className="btn btn-primary btn-sm"
                            >
                                Go to Jam
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        )}
    </div>


    );
}
