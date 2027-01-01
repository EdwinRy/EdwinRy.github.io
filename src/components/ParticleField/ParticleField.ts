import { fragmentShader, vertexShader } from "./shaders/particlePoint";

export function startParticles(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext) {
    const program = gl.createProgram();
    for (const [type, source] of [
        [gl.VERTEX_SHADER, vertexShader],
        [gl.FRAGMENT_SHADER, fragmentShader],
    ] as const) {
        const shader = gl.createShader(type)!;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
        gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.warn("Particle shader failed to link", gl.getProgramInfoLog(program));
        gl.deleteProgram(program);
        return;
    }
    gl.useProgram(program);

    const count = 200;
    const seeds = new Float32Array(count * 3);
    for (let i = 0; i < seeds.length; i += 3) {
        seeds[i] = Math.random() * 2 - 1;
        seeds[i + 1] = Math.random() * 2 - 1;
        seeds[i + 2] = Math.random() * 3;
    }
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
    const seed = gl.getAttribLocation(program, "seed");
    gl.enableVertexAttribArray(seed);
    gl.vertexAttribPointer(seed, 3, gl.FLOAT, false, 0, 0);

    const time = gl.getUniformLocation(program, "time");
    const dark = gl.getUniformLocation(program, "dark");
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);

    const resize = new ResizeObserver(() => {
        const scale = Math.min(2, Math.max(1.25, window.devicePixelRatio));
        canvas.width = Math.round(canvas.clientWidth * scale);
        canvas.height = Math.round(canvas.clientHeight * scale);
        gl.viewport(0, 0, canvas.width, canvas.height);
    });
    resize.observe(canvas);

    const start = performance.now();
    let frame = 0;
    function draw(now: number) {
        const isDark = document.documentElement.classList.contains("dark");
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(time, (now - start) / 1000);
        gl.uniform1i(dark, Number(isDark));
        gl.drawArraysInstanced(gl.POINTS, 0, count, isDark ? 3 : 1);
        frame = requestAnimationFrame(draw);
    }

    const visibility = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    visibility.observe(canvas);

    return () => {
        cancelAnimationFrame(frame);
        visibility.disconnect();
        resize.disconnect();
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
    };
}
