attribute float flipped;
attribute vec4 bevel;

varying float vflipped;
varying vec4 vbevel; // top, bottom, left, right

void main() {
   gl_TexCoord[0] = gl_MultiTexCoord0;
   gl_Position = gl_ModelViewProjectionMatrix * gl_Vertex;
   gl_FrontColor = vec4(1.0, 1.0, 1.0, 1.0);
   vflipped = flipped;
   vbevel = bevel;
}
