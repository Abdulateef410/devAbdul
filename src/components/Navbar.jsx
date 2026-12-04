import { useState, useEffect } from "react";
import dayjs from "dayjs";

const Navbar = () => {
  const [currentTime, setCurrentTime] = useState(() =>
    dayjs().format("ddd MMMM D, h:mm A")
  );

  useEffect(() => {
    let timer;

    const scheduleNextMinute = () => {
      const now = new Date();
      const msUntilNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds() + 50;
      timer = setTimeout(() => {
        setCurrentTime(dayjs().format("ddd MMMM D, h:mm A"));
        scheduleNextMinute();
      }, Math.max(1000, msUntilNextMinute));
    };

    scheduleNextMinute();

    return () => clearTimeout(timer);
  }, []);

  return (
    <nav>
      <div className="flex items-center gap-2">
        <p className="navbar-brand font-bold text-[18px] tracking-tight select-none text-white">
          {"Dev-Abdul"}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <span className="flex items-center justify-center p-1" aria-hidden="true">
          <img
            src="/icons/user.svg"
            alt=""
            aria-hidden="true"
            className="w-4 h-4 object-contain brightness-0 invert"
            style={{ filter: "brightness(0) invert(1)" }}
          />
        </span>

        <time className="text-xs sm:text-sm font-medium text-white select-none whitespace-nowrap">
          {currentTime}
        </time>
      </div>
    </nav>
  );
};

export default Navbar;
