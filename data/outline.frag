uniform sampler2D tex;
uniform float texSize;

void main(void) {
    float here = texture2D(tex, floor(gl_TexCoord[0].st) / texSize).a;
    float topLeft = texture2D(tex, floor(gl_TexCoord[0].st - vec2(-1.0, -1.0)) / texSize).a;
    float top = texture2D(tex, floor(gl_TexCoord[0].st - vec2(0.0, -1.0)) / texSize).a;
    float topRight = texture2D(tex, floor(gl_TexCoord[0].st - vec2(1.0, -1.0)) / texSize).a;
    float right = texture2D(tex, floor(gl_TexCoord[0].st - vec2(1.0, 0.0)) / texSize).a;
    float bottomRight = texture2D(tex, floor(gl_TexCoord[0].st - vec2(1.0, 1.0)) / texSize).a;
    float bottom = texture2D(tex, floor(gl_TexCoord[0].st - vec2(0.0, 1.0)) / texSize).a;
    float bottomLeft = texture2D(tex, floor(gl_TexCoord[0].st - vec2(-1.0, 1.0)) / texSize).a;
    float left = texture2D(tex, floor(gl_TexCoord[0].st - vec2(-1.0, 0.0)) / texSize).a;
    float sum = here + topLeft + top + topRight + right + bottomRight + bottom + bottomLeft + left;
    if (sum < 8.99 && sum > 0.01 && here > 0.01) {
        gl_FragColor = gl_Color;//vec4(1.0, 0.1, 0.1, 1.0);
    } else {
        gl_FragColor = vec4(1.0, 0.1, 0.1, 0.0);
    }
}
