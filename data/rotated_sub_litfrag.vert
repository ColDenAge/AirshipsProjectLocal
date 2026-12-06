attribute float flipped;
attribute float angle;
attribute vec3 srcA;
attribute vec3 trgA;
attribute vec3 srcB;
attribute vec3 trgB;

varying float vflipped;
varying float vangle;
varying vec3 vSrcA;
varying vec3 vTrgA;
varying vec3 vSrcB;
varying vec3 vTrgB;

void main() {
   gl_TexCoord[0] = gl_MultiTexCoord0;
   gl_Position = gl_ModelViewProjectionMatrix * gl_Vertex;
   vflipped = flipped;
   vangle = angle;
   vSrcA = srcA;
   vTrgA = trgA;
   vSrcB = srcB;
   vTrgB = trgB;
}
