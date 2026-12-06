attribute vec4 tint;
attribute vec3 maskOffsetAndEnabled;
attribute vec2 globalTexCoord;
attribute vec4 paint;

varying vec3 vmaskOffsetAndEnabled;
varying vec2 vglobalTexCoord;
varying vec4 vpaint;

void main() {
    gl_TexCoord[0] = gl_MultiTexCoord0;
    gl_Position = gl_ModelViewProjectionMatrix * gl_Vertex;
    gl_FrontColor = tint;
    vmaskOffsetAndEnabled = maskOffsetAndEnabled;
    vglobalTexCoord = globalTexCoord;
    vpaint = paint;
}
