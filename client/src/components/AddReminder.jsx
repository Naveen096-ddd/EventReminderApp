import React,{useState,useEffect} from 'react'
const AddReminder = () => {
    const today = new Date().toISOString().split("T")[0];
    const nowTime = new Date()
    const [date, setDate] = useState(today);
    const [time, setTime] = useState(nowTime);
    const [title, setTitle] = useState("");
    const [events, setEvents] = useState([]);

    useEffect(() => {
        const savedEvents = localStorage.getItem("events");
        if (savedEvents) {
        setEvents(JSON.parse(savedEvents));
        }
    }, []);
   useEffect(() => {
            localStorage.setItem("events", JSON.stringify(events));
    }, [events]);
    useEffect(() => {
    if (!("Notification" in window)) {
        alert("This browser does not support desktop notification");
    }
    }, []);

   useEffect(() => {
        if (Notification.permission !== "granted") Notification.requestPermission();
        const interval = setInterval(() =>
            events.forEach(e =>
                Date.now() >= new Date(`${e.date}T${e.time}`).getTime() - 60000 &&
                Date.now() < new Date(`${e.date}T${e.time}`).getTime() &&
                Notification.permission === "granted" &&
                new Notification(`${e.title} starts in 1 minute!`)
            ),
        1000);
        return () => clearInterval(interval);
    }, [events]);


   const handleDelete = (id) => {
    setEvents(events.filter((event) => event.id !== id));
   };
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title || !date || !time) return;

        const newEvent = { id: Date.now(), title, date, time };
        setEvents([...events, newEvent]);

        setTitle("");
        setDate(today);
        setTime(nowTime);
    };
    const sortedEvents = [...events].sort((a, b) => new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`));

  return (
    <form onSubmit={handleSubmit} className='flex flex-col justify-center items-center min-h-screen w-full bg-gray-50'>
        <div className='m-2 p-4 border border-gray-300 rounded-lg shadow-md w-full max-w-4xl'>
            <h1 className=' flex mt-8 text-2xl justify-center font-bold text-black'>Add Event</h1>
            <div className='m-4'>
                <label  className="block mb-2.5 text-sm font-medium text-heading">Title:</label>
                <input type="title" value={title} onChange={(e) => setTitle(e.target.value)} className="border border-gray-300 p-2 rounded-md focus:ring-2 focus:ring-blue-500 w-full"/>
            </div>
            <div className='m-4'>
                <label  className="block mb-2.5 text-sm font-medium text-heading">Date:</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="border border-gray-300 p-2 rounded-md focus:ring-2 focus:ring-blue-500 w-full"/>
            </div>
            <div className='m-4'>
                <label  className="block mb-2.5 text-sm font-medium text-heading">Time:</label>
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="border border-gray-300 p-2 rounded-md focus:ring-2 focus:ring-blue-500 w-full"/>
            </div>
            <div className='flex justify-center mt-4'>
                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition"
                    >
                    Add Event
                </button>
            </div>
            <div className="mt-8 w-full max-w-2xl">
                <h2 className="text-xl font-bold mb-4">Upcoming Events</h2>
                {sortedEvents.length === 0 ? (
                <p className="text-gray-500">No events added yet.</p>
                ) : (
                <ul className="space-y-2">
                    {sortedEvents.map((event) => (
                    <li key={event.id} className="flex justify-between items-center p-2 border rounded-md shadow-sm">
                        <table className="w-full border-collapse border border-gray-300">
                            <thead>
                                <tr className="bg-gray-100">
                                <th className="border border-gray-300 px-4 py-2 text-left">Title</th>
                                <th className="border border-gray-300 px-4 py-2 text-left">Date</th>
                                <th className="border border-gray-300 px-4 py-2 text-left">Time</th>
                                <th className="border border-gray-300 px-4 py-2 text-left">Action</th>

                                </tr>
                            </thead>
                            <tbody>
                                {events.map((event) => (
                                <tr key={event.id} className="hover:bg-gray-50">
                                    <td className="border border-gray-300 px-4 py-2 font-medium">{event.title}</td>
                                    <td className="border border-gray-300 px-4 py-2 text-sm text-gray-500">{event.date}</td>
                                    <td className="border border-gray-300 px-4 py-2 text-sm text-gray-500">{event.time}</td>
                                    <td className="border border-gray-300 px-4 py-2 text-sm text-gray-500">
                                        <button onClick={() => handleDelete(event.id)}
                                        className="bg-red-600 hover:bg-red-700 text-white py-1 px-3 rounded-md transition"
                                        >
                                        Delete
                                        </button>
                                    </td>
                                </tr>
                                ))}
                            </tbody>
                            </table>
                    </li>
                    ))}
                </ul>
                )}
            </div>
        </div>
    </form>
  )
}

export default AddReminder
