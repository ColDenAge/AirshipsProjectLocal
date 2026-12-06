attribute vec4 tint;

attribute vec3 srcA;
attribute vec3 trgA;

varying vec3 vSrcA;
varying vec3 vTrgA;

void main() {
    gl_TexCoord[0] = gl_MultiTexCoord0;
    gl_Position = gl_ModelViewProjectionMatrix * gl_Vertex;
    gl_FrontColor = tint;
    vSrcA = srcA;
    vTrgA = trgA;
}
