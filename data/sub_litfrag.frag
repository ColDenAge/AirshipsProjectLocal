uniform sampler2D tex;
uniform sampler2D lightFromLeft;
uniform sampler2D lightFromTop;
uniform sampler2D lightFromRight;
uniform sampler2D lightFromBottom;
uniform sampler2D bump;
uniform vec2 lightSize;
uniform float screenHeight;
uniform vec4 ambient;
uniform float ambientSaturation;
uniform float texSize;

varying float vflipped;
varying float vstrength;
varying vec3 vSrcA;
varying vec4 vTrgA;

void main(void) {
    vec4 bumpLookup = texture2D(bump, floor(gl_TexCoord[0].st) / texSize);
    float shiny = bumpLookup.z;
	vec4 base = texture2D(tex, floor(gl_TexCoord[0].st) / texSize);
    if ((base.x - vSrcA.x) * (base.x - vSrcA.x) + (base.y - vSrcA.y) * (base.y - vSrcA.y) + (base.z - vSrcA.z) * (base.z - vSrcA.z) < 0.000256) {
        base.xyz = vTrgA.xyz;
        if (vTrgA.w > 0.0) {
            shiny = vTrgA.w;
        }
    }

    float leftM = max(bumpLookup.y - 0.3, 0.0) * 2.0 * shiny* vstrength;
    float rightM = max(0.7 - bumpLookup.y, 0.0) * 2.0 * shiny * vstrength;
    float topM = max(bumpLookup.x - 0.3, 0.0) * 2.0 * shiny * vstrength;
    float bottomM = max(0.7 - bumpLookup.x, 0.0) * 2.0 * shiny * vstrength;
	
	vec4 lightTop = texture2D(lightFromTop, vec2(gl_FragCoord.x, screenHeight - gl_FragCoord.y) / lightSize / 4.0);
	lightTop = vec4(lightTop.x * topM, lightTop.y * topM, lightTop.z * topM, 0);
	
	vec4 lightBottom = texture2D(lightFromBottom, vec2(gl_FragCoord.x, screenHeight - gl_FragCoord.y) / lightSize / 4.0);
	lightBottom = vec4(lightBottom.x * bottomM, lightBottom.y * bottomM, lightBottom.z * bottomM, 0);
	
    vec4 lightLeft = texture2D(lightFromLeft, vec2(gl_FragCoord.x, screenHeight - gl_FragCoord.y) / lightSize / 4.0);
	vec4 lightRight = texture2D(lightFromRight, vec2(gl_FragCoord.x, screenHeight - gl_FragCoord.y) / lightSize / 4.0);
	
	if (vflipped > 0.9) {
	    lightLeft = vec4(lightLeft.x * rightM, lightLeft.y * rightM, lightLeft.z * rightM, 0);
	    lightRight = vec4(lightRight.x * leftM, lightRight.y * leftM, lightRight.z * leftM, 0);
	} else {
	    lightLeft = vec4(lightLeft.x * leftM, lightLeft.y * leftM, lightLeft.z * leftM, 0);
	    lightRight = vec4(lightRight.x * rightM, lightRight.y * rightM, lightRight.z * rightM, 0);
	}
	
	mat4 satur = mat4(
	    (1.0 - ambientSaturation) / 3.0 + ambientSaturation,
	    (1.0 - ambientSaturation) / 3.0,
	    (1.0 - ambientSaturation) / 3.0,
	    0.0,
	    
	    (1.0 - ambientSaturation) / 3.0,
	    (1.0 - ambientSaturation) / 3.0 + ambientSaturation,
	    (1.0 - ambientSaturation) / 3.0,
	    0.0,
	    
	    (1.0 - ambientSaturation) / 3.0,
	    (1.0 - ambientSaturation) / 3.0,
	    (1.0 - ambientSaturation) / 3.0 + ambientSaturation,
	    0.0,
	    
	    0.0,
	    0.0,
	    0.0,
	    1.0
	);
	
	float am = max(0.85, min(1.1, 164.0 / 256.0 + bumpLookup.z));
	vec4 ambientMult = vec4(am, am, am, 1.0);
	
	gl_FragColor = base * gl_Color * ambient * satur * ambientMult + lightLeft + lightRight + lightTop + lightBottom;
}
