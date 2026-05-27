import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const API = "http://localhost:8080/flights";

  const [flights, setFlights] = useState([]);

  const [flight, setFlight] = useState({
    code: "",
    carrier: "",
    source: "",
    destination: "",
    cost: "",
  });

  const [searchCode, setSearchCode] = useState("");

  const [carrier, setCarrier] = useState("");

  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");

  const [min, setMin] = useState("");
  const [max, setMax] = useState("");

  const getAllFlights = async () => {
    const response = await axios.get(API);

    setFlights(response.data);
  };

  useEffect(() => {
    (async () => {
      const response = await axios.get(API);
      setFlights(response.data);
    })();
  }, []);

  // Handle Input
  const handleChange = (e) => {
    setFlight({
      ...flight,
      [e.target.name]: e.target.value,
    });
  };

  // Save Flight
  const saveFlight = async (e) => {
    e.preventDefault();

    await axios.post(API, flight);

    alert("Flight Added");

    getAllFlights();

    setFlight({
      code: "",
      carrier: "",
      source: "",
      destination: "",
      cost: "",
    });
  };

  // Delete Flight
  const deleteFlight = async (code) => {
    await axios.delete(`${API}/${code}`);

    getAllFlights();
  };

  // Search By Code
  const findByCode = async () => {
    const response = await axios.get(`${API}/${searchCode}`);

    setFlights([response.data]);
  };

  // Search By Carrier
  const findByCarrier = async () => {
    const response = await axios.get(`${API}/carrier/${carrier}`);

    setFlights(response.data);
  };

  // Search By Route
  const findByRoute = async () => {
    const response = await axios.get(
      `${API}/route?source=${source}&destination=${destination}`,
    );

    setFlights(response.data);
  };

  // Search By Price
  const findByPrice = async () => {
    const response = await axios.get(`${API}/price?min=${min}&max=${max}`);

    setFlights(response.data);
  };

  return (
    <div className="relative min-h-screen font-mono overflow-hidden bg-linear-to-br from-sky-50 via-sky-100 to-cyan-200 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl" />
        <div className="absolute right-0 top-24 h-96 w-96 rounded-full bg-white/40 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-cyan-300/30 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl space-y-6">
        <div className="rounded-3xl border border-white/60 bg-white/55 px-6 py-6  backdrop-blur-xl sm:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">
                Flight Control
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                Flight App
              </h1>
            </div>

   
          </div>
        </div>

        <form
          onSubmit={saveFlight}
          className="rounded-3xl border border-white/60 bg-white/70 p-6  backdrop-blur-xl"
        >
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-slate-900">Add Flight</h2>


          </div>

          <div className="grid gap-3 md:grid-cols-5">
            <input
              type="text"
              name="code"
              placeholder="Code"
              value={flight.code}
              onChange={handleChange}
              className="rounded-2xl border border-sky-100 bg-white/90 px-4 py-3 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-200"
            />

            <input
              type="text"
              name="carrier"
              placeholder="Carrier"
              value={flight.carrier}
              onChange={handleChange}
              className="rounded-2xl border border-sky-100 bg-white/90 px-4 py-3 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-200"
            />

            <input
              type="text"
              name="source"
              placeholder="Source"
              value={flight.source}
              onChange={handleChange}
              className="rounded-2xl border border-sky-100 bg-white/90 px-4 py-3 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-200"
            />

            <input
              type="text"
              name="destination"
              placeholder="Destination"
              value={flight.destination}
              onChange={handleChange}
              className="rounded-2xl border border-sky-100 bg-white/90 px-4 py-3 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-200"
            />

            <input
              type="number"
              name="cost"
              placeholder="Cost"
              value={flight.cost}
              onChange={handleChange}
              className="rounded-2xl border border-sky-100 bg-white/90 px-4 py-3 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-200"
            />
          </div>

          <button className="mt-5 rounded-2xl bg-linear-to-r from-sky-600 to-cyan-500 px-6 py-3 font-semibold text-white  transition hover:scale-[1.01]">
            Save Flight
          </button>
        </form>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-white/60 bg-white/70 p-5  backdrop-blur-xl">
            <h2 className="mb-3 text-lg font-bold text-slate-900">
              Search By Code
            </h2>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Flight Code"
                value={searchCode}
                onChange={(e) => setSearchCode(e.target.value)}
                className="w-full rounded-2xl border border-sky-100 bg-white/90 px-4 py-3 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-200"
              />

              <button
                type="button"
                onClick={findByCode}
                className="rounded-2xl bg-sky-700 px-4 font-semibold text-white transition hover:bg-sky-800"
              >
                Search
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-white/60 bg-white/70 p-5  backdrop-blur-xl">
            <h2 className="mb-3 text-lg font-bold text-slate-900">
              Search By Carrier
            </h2>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Carrier"
                value={carrier}
                onChange={(e) => setCarrier(e.target.value)}
                className="w-full rounded-2xl border border-sky-100 bg-white/90 px-4 py-3 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-200"
              />

              <button
                type="button"
                onClick={findByCarrier}
                className="rounded-2xl bg-cyan-600 px-4 font-semibold text-white transition hover:bg-cyan-700"
              >
                Search
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-white/60 bg-white/70 p-5  backdrop-blur-xl">
            <h2 className="mb-3 text-lg font-bold text-slate-900">
              Search By Route
            </h2>

            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                placeholder="Source"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="rounded-2xl border border-sky-100 bg-white/90 px-4 py-3 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-200"
              />

              <input
                type="text"
                placeholder="Destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="rounded-2xl border border-sky-100 bg-white/90 px-4 py-3 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-200"
              />

              <button
                type="button"
                onClick={findByRoute}
                className="rounded-2xl bg-sky-600 px-4 font-semibold text-white transition hover:bg-sky-700"
              >
                Search
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-white/60 bg-white/70 p-5  backdrop-blur-xl">
            <h2 className="mb-3 text-lg font-bold text-slate-900">
              Search By Price
            </h2>

            <div className="grid grid-cols-3 gap-2">
              <input
                type="number"
                placeholder="Min"
                value={min}
                onChange={(e) => setMin(e.target.value)}
                className="rounded-2xl border border-sky-100 bg-white/90 px-4 py-3 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-200"
              />

              <input
                type="number"
                placeholder="Max"
                value={max}
                onChange={(e) => setMax(e.target.value)}
                className="rounded-2xl border border-sky-100 bg-white/90 px-4 py-3 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-200"
              />

              <button
                type="button"
                onClick={findByPrice}
                className="rounded-2xl bg-blue-700 px-4 font-semibold text-white transition hover:bg-blue-800"
              >
                Search
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/60 bg-white/75 p-6  backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-slate-900">Flights</h2>

            <button
              onClick={getAllFlights}
              className="rounded-2xl bg-slate-900 px-4 py-2 font-semibold text-white transition hover:bg-slate-800"
            >
              Show All
            </button>
          </div>

          <table className="w-full overflow-hidden rounded-2xl border border-sky-100 bg-white/90">
            <thead>
              <tr className="bg-sky-100 text-slate-700">
                <th className="border border-sky-100 p-3">Code</th>

                <th className="border border-sky-100 p-3">Carrier</th>

                <th className="border border-sky-100 p-3">Source</th>

                <th className="border border-sky-100 p-3">Destination</th>

                <th className="border border-sky-100 p-3">Cost</th>

                <th className="border border-sky-100 p-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {flights.map((f) => (
                <tr key={f.code} className="text-center even:bg-sky-50/70">
                  <td className="border border-sky-100 p-3">{f.code}</td>

                  <td className="border border-sky-100 p-3">{f.carrier}</td>

                  <td className="border border-sky-100 p-3">{f.source}</td>

                  <td className="border border-sky-100 p-3">{f.destination}</td>

                  <td className="border border-sky-100 p-3 font-medium text-slate-700">
                    ₹ {f.cost}
                  </td>

                  <td className="border border-sky-100 p-3">
                    <button
                      onClick={() => deleteFlight(f.code)}
                      className="rounded-2xl bg-rose-500 px-3 py-1.5 font-semibold text-white transition hover:bg-rose-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;
