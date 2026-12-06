uniform sampler2D tex;
uniform float texSize;
uniform vec3 darkest;
uniform vec3 dark;
uniform vec3 light;

void main(void) {    
	 vec4 original = texture2D(tex, floor(gl_TexCoord[0].st) / texSize);
	 float amt = (original.x / 3.0 + original.y / 3.0 + original.z / 3.0);
	 if (amt > 0.5) {
    	 gl_FragColor = vec4(light.x, light.y, light.z, original.a);
	 } else if (amt > 0.08) {
    	 gl_FragColor = vec4(dark.x, dark.y, dark.z, original.a);
	 } else {
    	 gl_FragColor = vec4(darkest.x, darkest.y, darkest.z, original.a);
	 }
}
