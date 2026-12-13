import { useTheme } from "@/components/themeProvider";
import { AnimatedThemeToggler } from "../ui/animated-theme-toggler";

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme();

    return (
        <AnimatedThemeToggler
            theme={theme}
            onThemeChange={setTheme}
            aria-label="Toggle theme"
        />
    );
}
