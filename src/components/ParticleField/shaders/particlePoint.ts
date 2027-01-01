import { snoise2d } from "../../../lib/shaders/snoise2d";

export const vertexShader = `#version 300 es
in vec3 seed;
uniform float time;
uniform bool dark;
out vec3 colour;

${snoise2d}

void main() {
    float offset = snoise(seed.xy + time / 8.0) * 0.05;
    vec2 drift = vec2(1.0, -1.0) * time / 20.0;
    vec2 pos = mod(seed.xy + offset + drift, 2.0) - 1.0;
    float size = 5.0 + seed.z;
    colour = vec3(0.0);

    // Separate the RGB channels radially without a full-screen texture pass.
    if (dark) {
        float shift = float(gl_InstanceID - 1) * 0.003 * length(pos);
        pos += shift;
        colour[gl_InstanceID] = 1.0;
        size *= 1.3;
    }

    gl_Position = vec4(pos * 1.3, 0.0, 1.0);
    gl_PointSize = size;
}
`;

export const fragmentShader = `#version 300 es
precision highp float;
uniform float time;
in vec3 colour;
out vec4 pixel;

void main() {
    float opacity = 0.5 - 0.5 * cos(3.14159265 * min(time * 0.5, 1.0));
    pixel = vec4(colour * opacity, opacity);
}
`;
