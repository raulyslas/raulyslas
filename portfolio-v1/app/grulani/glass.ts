import { ShaderMaterial } from "three";

// Direct lighting from a virtual photo studio, evaluated per fragment. Trace
// the second intersection in bottle space so the far face still bends light
// when the bottle is seen edge on. The neck and shoulder use local radii.
export function blownGlass() {
  return new ShaderMaterial({
    uniforms: { lift: { value: 0 } },
    vertexShader: `
      varying vec3 p, n, eye;
      varying mat3 world;
      void main() {
        world = mat3(modelMatrix);
        p = position;
        n = normal;
        eye = (inverse(modelMatrix) * vec4(cameraPosition,1.)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }
    `,
    fragmentShader: `
      varying vec3 p, n, eye;
      varying mat3 world;
      uniform float lift;
      float band(float a, float b, float w, float x) {
        return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));
      }
      float noise(vec3 q) {
        return fract(sin(dot(q,vec3(12.9898,78.233,37.719))) * 43758.5453);
      }
      // A sweep of paper behind the object, two black flags, a ceiling
      // bounce, a vertical strip light and a large rectangular softbox.
      vec3 studio(vec3 v) {
        float a = atan(v.x,-v.z);
        vec3 c = mix(vec3(.87,.864,.836),vec3(.998,.994,.976),smoothstep(-.4,.75,v.y));
        c *= 1.-.86*band(.89,2.52,.1,abs(a))*(1.-smoothstep(.42,.85,abs(v.y)));
        c *= 1.-.77*band(2.84,3.55,.09,abs(a));
        c *= 1.-.5*band(.42,.62,.045,v.y);
        float side = band(-2.48,-2.24,.048,a)*band(-.32,.68,.06,v.y);
        float strip = band(1.48,1.56,.014,a)*band(-.34,.73,.02,v.y);
        float top = band(.72,.89,.035,v.y)*band(-2.8,1.6,.05,a);
        return c + vec3(1.,.992,.98)*(side*3.1+strip*4.8+top*3.);
      }
      void main() {
        float y=p.y;
        vec3 incident=normalize(p-eye);
        // Slight variations from hand-blowing, most visible in reflected strips.
        vec3 ripple = .0035*sin(p.zxy*.41+p.yzx*.09) + .002*sin(p.yzx*1.17);
        vec3 N=normalize(n+ripple+.008*sin(.13*p.zxy+.05*p.xyz));
        float angle=max(0.,dot(-incident,N));
        float fresnel=.043+.957*pow(1.-angle,5.);
        vec3 bounce=studio(world*reflect(incident,N));
        float neck=smoothstep(145.,165.,y);
        vec2 radius=mix(vec2(64.,32.),vec2(15.),neck);
        float fill=1.-smoothstep(149.6,150.1,y);
        vec3 ray=refract(incident,N,1./1.51);
        // Approximate the second boundary between the glass wall and the spirit.
        vec3 wet=refract(ray,N,1.51/1.36);
        if(dot(wet,wet)>.01) ray=mix(ray,wet,fill*.9);
        vec2 o=p.xz/radius, d=ray.xz/radius;
        float A=dot(d,d), B=dot(d,o);
        float travel=clamp((-B+sqrt(max(0.,B*B-A*(dot(o,o)-1.))))/max(A,.000001),0.,145.);
        vec3 farP=p+ray*travel;
        vec3 farN=normalize(vec3(farP.x/(radius.x*radius.x),0.,farP.z/(radius.y*radius.y)));
        vec3 outgoing=refract(ray,-farN,mix(1.51,1.36,fill));
        float tir=1.-step(.01,dot(outgoing,outgoing));
        if(tir>.5) outgoing=reflect(ray,farN);
        vec3 transmitted=min(studio(world*outgoing),vec3(1.12));
        transmitted=mix(transmitted,vec3(.26,.32,.28)+.24*transmitted,tir*.82);
        // The back of the paper label is visible through the opposite face.
        float paper=band(34.,126.,.65,farP.y)*smoothstep(-.8,.8,farP.x+farP.z*.21);
        transmitted=mix(transmitted,vec3(.86,.817,.75),paper*(1.-tir)*.86);
        // Air space, cork and meniscus under the shoulder.
        // Intersect the viewing ray with the flat surface inside the oval shoulder.
        vec2 surface=p.xz+(150.-y)*incident.xz/(abs(incident.y)<.001?.001:incident.y);
        float level=length(surface/vec2(40.,22.));
        float width=clamp(fwidth(level),.01,.36);
        float surfaceVisible=step(0.,(150.-y)*incident.y);
        float line=surfaceVisible*(1.-smoothstep(1.-width,1.+width,level));
        float water=surfaceVisible*band(.89,1.02,width,level);
        float lip=band(170.8,173.,.45,y)+band(179.4,181.,.26,y);
        float plug=smoothstep(167.,169.,y)*smoothstep(.35,.76,angle);
        transmitted=mix(transmitted,vec3(.66,.48,.335)+noise(floor(p*4.))*.075,plug*.93);
        transmitted*=1.-.46*lip;
        transmitted=mix(transmitted,vec3(.78,.794,.74),line*.47);
        transmitted*=1.-.4*water;
        transmitted+=vec3(.27)*band(.8,.87,width,level)*surfaceVisible;
        float bottom=1.-smoothstep(28.,38.,farP.y);
        transmitted=mix(transmitted,vec3(.52,.46,.36)+transmitted*.34,bottom*.71*(1.-lift));
        float heel=1.-smoothstep(29.,35.,y);
        transmitted*=1.-heel*(.24+.19*sin(3.2*y+.18*p.x));
        // Beer-Lambert tint and dark edges where the glass is thick.
        vec3 tint=exp(-vec3(.022,.011,.019)*(1.15+heel*7.+travel*.014)/max(angle,.23));
        transmitted*=tint;
        transmitted+=vec3(.081,.068,.084)*smoothstep(35.,132.,y)*(1.-neck);
        float sideWall=band(.31,.44,.066,angle)*band(30.,141.,7.,y);
        transmitted*=1.-.18*sideWall;
        transmitted+=.08*band(.43,.48,.034,angle);
        transmitted+=.035*sin(.125*p.x+.04*y)*sin(.105*p.z-.027*y);
        transmitted*=.46+.54*smoothstep(.04,.51,angle);
        vec3 c=mix(transmitted,bounce,fresnel);
        c+=max(bounce-1.,vec3(0.))*.072;
        c+=.04*pow(1.-angle,3.);
        gl_FragColor=vec4(c,1.);
      }
    `,
  });
}
