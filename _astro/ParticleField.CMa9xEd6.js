function e(e,t){let n=t.createProgram();for(let[e,r]of[[t.VERTEX_SHADER,`#version 300 es
in vec3 seed;
uniform float time;
uniform bool dark;
out vec3 colour;


//
// Description : Array and textureless GLSL 2D simplex noise function.
//      Author : Ian McEwan, Ashima Arts.
//  Maintainer : stegu
//     Lastmod : 20110822 (ijm)
//     License : Copyright (C) 2011 Ashima Arts. All rights reserved.
//               Distributed under the MIT License. See LICENSE file.
//               https://github.com/ashima/webgl-noise
//               https://github.com/stegu/webgl-noise
// 

vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec2 mod289(vec2 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec3 permute(vec3 x) {
  return mod289(((x*34.0)+10.0)*x);
}

float snoise(vec2 v)
  {
  const vec4 C = vec4(0.211324865405187,  // (3.0-sqrt(3.0))/6.0
                      0.366025403784439,  // 0.5*(sqrt(3.0)-1.0)
                     -0.577350269189626,  // -1.0 + 2.0 * C.x
                      0.024390243902439); // 1.0 / 41.0
// First corner
  vec2 i  = floor(v + dot(v, C.yy) );
  vec2 x0 = v -   i + dot(i, C.xx);

// Other corners
  vec2 i1;
  //i1.x = step( x0.y, x0.x ); // x0.x > x0.y ? 1.0 : 0.0
  //i1.y = 1.0 - i1.x;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  // x0 = x0 - 0.0 + 0.0 * C.xx ;
  // x1 = x0 - i1 + 1.0 * C.xx ;
  // x2 = x0 - 1.0 + 2.0 * C.xx ;
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;

// Permutations
  i = mod289(i); // Avoid truncation effects in permutation
  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
		+ i.x + vec3(0.0, i1.x, 1.0 ));

  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m ;
  m = m*m ;

// Gradients: 41 points uniformly over a line, mapped onto a diamond.
// The ring size 17*17 = 289 is close to a multiple of 41 (41*7 = 287)

  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;

// Normalise gradients implicitly by scaling m
// Approximation of: m *= inversesqrt( a0*a0 + h*h );
  m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );

// Compute final noise value at P
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}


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
`],[t.FRAGMENT_SHADER,`#version 300 es
precision highp float;
uniform float time;
in vec3 colour;
out vec4 pixel;

void main() {
    float opacity = 0.5 - 0.5 * cos(3.14159265 * min(time * 0.5, 1.0));
    pixel = vec4(colour * opacity, opacity);
}
`]]){let i=t.createShader(e);t.shaderSource(i,r),t.compileShader(i),t.attachShader(n,i),t.deleteShader(i)}if(t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS)){console.warn(`Particle shader failed to link`,t.getProgramInfoLog(n)),t.deleteProgram(n);return}t.useProgram(n);let r=new Float32Array(600);for(let e=0;e<r.length;e+=3)r[e]=Math.random()*2-1,r[e+1]=Math.random()*2-1,r[e+2]=Math.random()*3;let i=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,i),t.bufferData(t.ARRAY_BUFFER,r,t.STATIC_DRAW);let a=t.getAttribLocation(n,`seed`);t.enableVertexAttribArray(a),t.vertexAttribPointer(a,3,t.FLOAT,!1,0,0);let o=t.getUniformLocation(n,`time`),s=t.getUniformLocation(n,`dark`);t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE);let c=new ResizeObserver(()=>{let n=Math.min(2,Math.max(1.25,window.devicePixelRatio));e.width=Math.round(e.clientWidth*n),e.height=Math.round(e.clientHeight*n),t.viewport(0,0,e.width,e.height)});c.observe(e);let l=performance.now(),u=0;function d(e){let n=document.documentElement.classList.contains(`dark`);t.clear(t.COLOR_BUFFER_BIT),t.uniform1f(o,(e-l)/1e3),t.uniform1i(s,Number(n)),t.drawArraysInstanced(t.POINTS,0,200,n?3:1),u=requestAnimationFrame(d)}let f=new IntersectionObserver(([e])=>{cancelAnimationFrame(u),e.isIntersecting&&(u=requestAnimationFrame(d))});return f.observe(e),()=>{cancelAnimationFrame(u),f.disconnect(),c.disconnect(),t.deleteBuffer(i),t.deleteProgram(n)}}export{e as startParticles};