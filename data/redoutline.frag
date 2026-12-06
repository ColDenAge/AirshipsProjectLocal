uniform sampler2D tex;
uniform float texSize;

void main(void) {    
    vec4 here = texture2D(tex, floor(gl_TexCoord[0].st) / texSize);
    if (here.a > 0.0) {
        gl_FragColor = vec4(1.0, 0.1, 0.1, 1.0);
    } else {
        gl_FragColor = vec4(1.0, 0.1, 0.1, 0.0);
    }
}
