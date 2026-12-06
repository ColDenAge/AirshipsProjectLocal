uniform sampler2D tex;
uniform sampler2D mask;
uniform vec2 texSize;

varying vec3 vmaskOffsetAndEnabled;
varying vec2 vglobalTexCoord;
varying vec4 vpaint;

void main(void) {    
    vec4 maskValue = texture2D(mask, floor(vglobalTexCoord + vmaskOffsetAndEnabled.xy) / texSize.y);
    if (vmaskOffsetAndEnabled.z > 0.0 && maskValue.a < 0.1) {
        gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        return;
    }
		    
	gl_FragColor = (texture2D(tex, floor(gl_TexCoord[0].st) / texSize.x) * vec4(1.0 - vpaint.w / 2.0, 1.0 - vpaint.w / 2.0, 1.0 - vpaint.w / 2.0, 1.0) + vec4(vpaint.x, vpaint.y, vpaint.z, 0.0) / 2.0) * gl_Color;
}
