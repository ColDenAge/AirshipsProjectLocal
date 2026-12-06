uniform sampler2D tex;
uniform float texSize;

void main(void) {    
	gl_FragColor = texture2D(tex, floor(gl_TexCoord[0].st) / texSize) * gl_Color;
}
