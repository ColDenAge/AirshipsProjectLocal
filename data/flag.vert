attribute float flagSize;
attribute vec2 texOffset;
attribute float awind;
attribute float at;
attribute float ayShift;

varying float vflagSize;
varying vec2 vtexOffset;
varying float wind;
varying float t;
varying float yShift;

void main() {
    gl_TexCoord[0] = gl_MultiTexCoord0;
    gl_Position = gl_ModelViewProjectionMatrix * gl_Vertex;
    gl_FrontColor = vec4(1.0, 1.0, 1.0, 1.0);
    vflagSize = flagSize;
    vtexOffset = texOffset;
    wind = awind;
    t = at;
    yShift = ayShift;
}
