uniform sampler2D tex;
uniform sampler2D map;
uniform sampler2D arms;

void main(void) {
    vec2 pos = gl_TexCoord[0].xy;
    vec4 base = texture2D(tex, pos);
    vec4 mapLookup = texture2D(map, pos);
    vec4 armsClr = texture2D(arms, mapLookup.xy);
    float mixAmt = mapLookup.a;
    gl_FragColor = base * (1.0 - mixAmt) + armsClr * mixAmt * gl_Color;
}
