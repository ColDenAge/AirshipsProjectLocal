attribute float flagSize;
attribute vec4 tint;
attribute float awind;
attribute float at;
attribute float ayShift;
attribute vec2 acoord;

varying float vflagSize;
varying float wind;
varying float t;
varying float yShift;
varying vec2 coord;

void main() {
    gl_Position = gl_ModelViewProjectionMatrix * gl_Vertex;
    gl_FrontColor = tint;
    vflagSize = flagSize;
    wind = awind;
    t = at;
    yShift = ayShift;
    coord = acoord;
}
