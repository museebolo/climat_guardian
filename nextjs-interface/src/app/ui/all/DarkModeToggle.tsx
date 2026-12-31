import React, { useContext } from "react";
import { Moon, Sun } from "lucide-react";
import { ThemeContext } from "@/lib/Theme";

const DarkModeToggle = () => {
  const { darkMode, toggleDarkMode } = useContext(ThemeContext);

  React.useEffect(() => {
    const classList = document.body.classList;
    if (darkMode) {
      classList.add("dark");
    } else {
      classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div onClick={toggleDarkMode} className="cursor-pointer">
      {darkMode ? (
        <Sun className="h-full w-full rounded-full p-2 transition dark:bg-zinc-800" />
      ) : (
        <Moon className="bg-secondary h-full w-full rounded-full p-2" />
      )}
    </div>
  );
};

export default DarkModeToggle;
