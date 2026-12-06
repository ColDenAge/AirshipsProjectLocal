attribute float flipped;
attribute float strength;
attribute vec4 tint;
attribute vec3 srcA;
attribute vec4 trgA;

varying float vflipped;
varying float vstrength;
varying vec3 vSrcA;
varying vec4 vTrgA;

void main() {
   gl_TexCoord[0] = gl_MultiTexCoord0;
   gl_Position = gl_ModelViewProjectionMatrix * gl_Vertex;
   vflipped = flipped;
   vstrength = strength;
   gl_FrontColor = tint;
   vSrcA = srcA;
   vTrgA = trgA;
}
