import { faBars } from "@fortawesome/free-solid-svg-icons";
import { type ReactNode, useState } from "react";
import { IconButton } from "../Interactive/IconButton";
import { VertSeparator } from "../Typography/VertSeparator";
import { NavOverlayMenu } from "./NavOverlayMenu";
import type { IconSize } from "../../lib/types";

export interface NavResponsiveProps {
    links: ReactNode,
    title?: ReactNode,
    socials: (size: IconSize) => ReactNode,
    buttons: ReactNode
}

export const NavResponsive = ({title, links, socials, buttons} : NavResponsiveProps) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const toggleMenu = () => setMenuOpen(!menuOpen);

    return (
        <>
            <div className={`w-full p-5 px-6 transition duration-150
                    bg-bg-1-light/85 dark:bg-bg-1-dark/85
                    z-40 fixed top-0`}
            >
                <NavLarge title={title} links={links} socials={socials} buttons={buttons} />
                <NavSmall title={title} buttons={buttons} toggleMenu={toggleMenu} />
            </div>

            <NavOverlayMenu toggleMenu={toggleMenu} visible={menuOpen}
                links={links} socials={socials} />
        </>
    )
}

const NavLarge = ({title, links, socials, buttons} : NavResponsiveProps) =>
    <div className="justify-between items-center lg:flex hidden">
        {title}
        <div className="flex gap-6 text-2xl">
            {links}
            <div><VertSeparator /></div>
            {socials("1x")}
            <div><VertSeparator /></div>
            {buttons}
        </div>
    </div>

const NavSmall = ({ title, buttons, toggleMenu }: Pick<NavResponsiveProps, "title" | "buttons"> & {
    toggleMenu: () => void
}) =>
    <div className="justify-between items-center max-w-screen-xl flex lg:hidden">
        {title}
        <div className="flex items-center gap-6 text-2xl">
            {buttons}
            <IconButton onClick={toggleMenu} title="Open menu" icon={faBars} />
        </div>
    </div>
