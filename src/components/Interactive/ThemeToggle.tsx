import { IconButton } from "./IconButton";
import { faCircleHalfStroke } from "@fortawesome/free-solid-svg-icons";
import { toggleTheme, useDarkTheme } from "../../lib/theme";

export const ThemeToggle = () => {
    const isDark = useDarkTheme();
    return (
        <IconButton onClick={toggleTheme} icon={faCircleHalfStroke} size="sm"
            title={isDark ? "Switch to light theme" : "Switch to dark theme"} />
    );
};
