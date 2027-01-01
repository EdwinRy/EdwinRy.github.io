import { PageRow } from "../components/Layout/PageRow";
import { ListVerticalTextSwitcher } from "../components/Effects/ListVerticalTextSwitcher";
import { useEffect, useRef, useState } from "react";

export const IntroScreen = () => {
    const background = useRef<HTMLDivElement>(null);
    const [hasWebGL, setHasWebGL] = useState(false);

    useEffect(() => {
        const canvas = document.createElement("canvas");
        const gl = canvas.getContext("webgl2", { depth: false });
        if (!gl) return;

        canvas.className = "block w-full h-full";
        background.current!.append(canvas);
        let stop: (() => void) | undefined;
        async function start() {
            const { startParticles } = await import("../components/ParticleField/ParticleField");
            if (!canvas.isConnected || !gl || gl.isContextLost()) return;
            stop = startParticles(canvas, gl);
            setHasWebGL(Boolean(stop));
        }
        function onLost(event: Event) {
            event.preventDefault();
            stop?.();
            setHasWebGL(false);
        }
        canvas.addEventListener("webglcontextlost", onLost);
        canvas.addEventListener("webglcontextrestored", start);
        void start();
        return () => {
            canvas.removeEventListener("webglcontextlost", onLost);
            canvas.removeEventListener("webglcontextrestored", start);
            stop?.();
            canvas.remove();
        };
    }, []);

    return (
        <PageRow id="introScreen" outerClassName="relative flex min-h-svh items-center py-20"
            innerClassName="flex w-full items-center justify-center"
        >
            <div className={`flex items-center gap-6 flex-col md:flex-row z-30 max-w-full p-4 sm:p-10 rounded-3xl
                ${hasWebGL ? "backdrop-blur-xs bg-bg-2-light/40 dark:bg-bg-2-dark/40" : ""}
            `}>
                <div>
                    <img src="/img/Edwin.png" alt="Edwin Rybarczyk"
                        width={250} height={250}
                        className="rounded-3xl mx-auto w-[250px] h-auto aspect-square object-cover" />
                </div>
                <div className="text-left">
                    <h1 className="text-3xl font-bold hidden sm:inline-block">
                        Hi, I&apos;m Edwin Rybarczyk
                    </h1>
                    <h1 className="text-3xl font-bold sm:hidden">Hi, I&apos;m Edwin</h1>
                    <div className="text-lg sm:text-xl">
                        <ListVerticalTextSwitcher>
                            <p>Software Developer 👨‍💻</p>
                            <p>Problem solver 🤔</p>
                            <p>ML Engineer 🧠</p>
                            <p>Continuous learner 🧑‍🎓</p>
                            <p>Fencer 🤺</p>
                        </ListVerticalTextSwitcher>
                    </div>
                </div>
            </div>
            <div ref={background} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10" />
        </PageRow>
    );
}
