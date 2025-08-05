import { Fragment, useState, useRef } from "react";

const WatchFunction = () => {
  const [time, setTime] = useState(0); // total elapsed ms
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  const timerRef = useRef(null);
  const startRef = useRef(null); // when stopwatch was last started

  const formatTime = (ms) => {
    let milliseconds = Math.floor((ms % 1000) / 10);
    let seconds = Math.floor((ms / 1000) % 60);
    let minutes = Math.floor((ms / (1000 * 60)) % 60);
    let hours = Math.floor(ms / (1000 * 60 * 60));

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(milliseconds).padStart(2, "0")}`;
  };

  const startWatch = () => {
    if (isRunning) return;
    setIsRunning(true);

    startRef.current = Date.now() - time; // continue from paused time
    timerRef.current = setInterval(() => {
      setTime(Date.now() - startRef.current);
    }, 10);
  };

  const stopWatch = () => {
    clearInterval(timerRef.current);
    setIsRunning(false);
  };

  const restart = () => {
    clearInterval(timerRef.current);
    setTime(0);
    setLaps([]);
    setIsRunning(false);
  };

  const addLap = () => {
    if (!isRunning) return;
    setLaps((prev) => [...prev, time]);
  };

  return (
    <Fragment>
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-center m-4 text-5xl sm:text-6xl md:text-7xl lg:text-8xl">Stop-Watch</h1>

        <div className="flex flex-col items-center">
          <div className="flex border-2 rounded-2xl justify-center items-center text-4xl sm:text-5xl md:text-6xl lg:text-7xl px-8 py-8">
            {formatTime(time)}
          </div>

          <div className="mt-6 flex space-x-4">
            <button onClick={startWatch} className="border rounded-lg px-4 py-2 hover:bg-gray-200">Start</button>
            <button onClick={stopWatch} className="border rounded-lg px-4 py-2 hover:bg-gray-200">Stop</button>
            <button onClick={restart} className="border rounded-lg px-4 py-2 hover:bg-gray-200">Restart</button>
            <button onClick={addLap} className="border rounded-lg px-4 py-2 hover:bg-gray-200">Lap</button>
          </div>

          {/* Lap Times */}
          {laps.length > 0 && (
            <div className="mt-6 w-full max-w-md">
              <h2 className="text-lg font-semibold mb-2">Lap Times</h2>
              <ul className="space-y-1">
                {laps.map((lap, index) => (
                  <li key={index} className="border-b py-1">
                    Lap {index + 1}: {formatTime(lap)}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </Fragment>
  );
};

export default WatchFunction;
