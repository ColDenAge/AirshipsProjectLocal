uniform sampler2D tex;
uniform sampler2D refTex;
uniform float texSize;
uniform vec4 ambient;

varying vec3 vSrcA;
varying vec3 vTrgA;

void main(void) {    
    vec4 base = texture2D(tex, floor(gl_TexCoord[0].st) / texSize);
    vec4 ref = texture2D(refTex, floor(gl_TexCoord[0].st) / texSize);
    if ((ref.x - vSrcA.x) * (ref.x - vSrcA.x) + (ref.y - vSrcA.y) * (ref.y - vSrcA.y) + (ref.z - vSrcA.z) * (ref.z - vSrcA.z) < 0.000256) {
        base.xyz = clamp(base.xyz + (vTrgA - vSrcA) * ambient.xyz, vec3(0.0, 0.0, 0.0), vec3(1.0, 1.0, 1.0));
    }
	gl_FragColor = base * gl_Color;
}
