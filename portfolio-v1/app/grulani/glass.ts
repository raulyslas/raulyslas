import { cut } from "./bottleGeometry";
import { ShaderMaterial, type Texture } from "three";

// Direct lighting from a virtual photo studio, evaluated per fragment. Trace
// the second intersection in bottle space so the far face still bends light
// when the bottle is seen edge on. The neck and shoulder use local radii.
export function blownGlass(paper: Texture, oak: Texture) {
  return new ShaderMaterial({
    uniforms: { paperMap: { value: paper }, oakMap: { value: oak }, lift: { value: 0 } },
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
      uniform sampler2D paperMap,oakMap;
      // Near the two ends of the wrap, x follows the broad face and z
      // follows the narrow spine. Include the same round tabs in refraction.
      float paperEdge(vec3 q) {
        float x=q.x-(q.z>0.?${cut.start}:3.82);
        float y=q.y-${cut.base.toFixed(1)};
        float end=min(y,${cut.height.toFixed(1)}-y);
        float corner=${cut.radius}-length(vec2(x,end));
        float crown=${cut.archRadius.toFixed(1)}-length(vec2(q.z+7.7,y-${cut.archY}));
        return max(max(min(x,end),corner),min(q.x-45.,crown))+${cut.margin};
      }
      // Studio sweep behind the bottle, dark cards just outside the image,
      // and asymmetric softboxes. Intensities above white light the glass.
      vec3 studio(vec3 v) {
        float a=atan(v.x,-v.z);
        vec3 c=mix(vec3(.893,.886,.878),vec3(1.,.999,.996),smoothstep(-.55,.09,v.y));
        c*=1.-.73*band(1.02,2.64,.31,abs(a))*(1.-smoothstep(.48,.91,abs(v.y)));
        c*=1.-.76*band(2.94,3.55,.14,abs(a));
        c*=1.-.48*band(.6,.81,.065,v.y);
        float side=band(-2.51,-2.16,.155,a)*band(-.13,.72,.125,v.y);
        float strip=band(1.47,1.56,.022,a)*band(-.32,.68,.065,v.y);
        float top=band(.71,.93,.062,v.y)*band(-2.9,1.62,.028,a);
        float bounce=band(2.06,2.53,.087,a)*band(.12,.48,.06,v.y);
        return c+vec3(1.,.998,.989)*(side*1.72+strip*3.1+top*3.7+bounce*.86);
      }
      // Solve the chord through the water and the wall separately. The
      // second intersection of the inside ellipse also locates the paper.
      float chord(vec2 p0,vec2 direction,vec2 axes){
        vec2 o=p0/axes,d=direction/axes;
        float A=dot(d,d),B=dot(o,d);
        return clamp((-B+sqrt(max(0.,B*B-A*(dot(o,o)-1.))))/max(A,.000001),0.,150.);
      }
      vec3 normalAt(vec3 point,vec2 axes){
        return normalize(vec3(point.x/(axes.x*axes.x),0.,point.z/(axes.y*axes.y)));
      }
      void main(){
        float y=p.y;
        vec3 incident=normalize(p-eye);
        vec2 uv=vec2(atan(p.x,p.z)*.134+.5,y/210.);
        // Low frequency waviness and small seeds in the blown glass.
        vec3 ripple=.003*sin(p.zxy*.34+p.yzx*.09)+.0015*sin(p.yzx*1.17);
        float rough=texture2D(paperMap,uv).g-.74;
        vec3 N=normalize(n+ripple+.006*sin(.125*p.zxy+.05*p.xyz)+.018*rough);
        float angle=max(0.,dot(-incident,N));
        float fresnel=.042+.958*pow(1.-angle,5.);
        vec3 bounce=studio(world*reflect(incident,N));
        float neck=smoothstep(143.,165.,y);
        vec2 radius=mix(vec2(64.,32.),vec2(14.),neck);
        float wall=2.5+.24*sin(.18*y+.07*p.z)+1.4*smoothstep(170.,172.,y);
        vec2 inside=radius-wall;
        float fill=1.-smoothstep(148.,149.,y);
        vec3 r1=refract(incident,N,1./1.51);
        vec3 entry=p+r1*(wall/max(.36,dot(-r1,N)));
        vec3 innerN=mix(N,normalAt(entry,inside),band(30.,128.,7.,y)*.8);
        float index=mix(1.,1.36,fill);
        vec3 r2=refract(r1,normalize(innerN),1.51/index);
        if(dot(r2,r2)<.01)r2=reflect(r1,innerN);
        float travel=chord(entry.xz,r2.xz,inside);
        vec3 through=entry+travel*r2;
        vec3 r3=refract(r2,-normalAt(through,inside),index/1.51);
        vec3 farP=through+chord(through.xz,r3.xz,radius)*r3;
        vec3 farN=normalAt(farP,radius);
        vec3 outgoing=refract(r3,-farN,1.51);
        float tir=1.-step(.01,dot(outgoing,outgoing));
        if(tir>.5)outgoing=reflect(r3,farN);
        vec3 backlight=studio(world*outgoing);
        vec3 transmitted=min(backlight,vec3(1.06));
        transmitted=mix(transmitted,vec3(.47,.49,.48)+.42*transmitted,tir*.92);
        float paper=smoothstep(-.4,.4,paperEdge(farP));
        float backing=texture2D(paperMap,vec2(farP.x/152.+.5,farP.y/152.)).g;
        transmitted=mix(transmitted,vec3(.745,.716,.657)+.18*backing,paper*(1.-tir)*.82);
        // Paper thickness and the fine shadow cast where the cut edge meets glass.
        transmitted*=1.-.16*band(-.7,.18,.38,paperEdge(p));
        // The liquid level stays horizontal when the camera orbits. A curved
        // meniscus reflects a thin bright line just inside the dark contour.
        vec2 surface=p.xz+(148.5-y)*incident.xz/(abs(incident.y)<.001?.001:incident.y);
        float level=length(surface/vec2(44.,23.));
        float width=clamp(fwidth(level)*.8,.012,.27);
        float visible=step(0.,(148.5-y)*incident.y);
        float line=visible*(1.-smoothstep(1.-width,1.+width,level));
        float grazing=1.-smoothstep(.05,.64,abs(incident.y));
        float water=visible*band(.96,1.02,width,level)*(.08+.92*grazing);
        transmitted=mix(transmitted,vec3(.765,.79,.74),line*.47);
        transmitted*=1.-.62*water;
        transmitted+=vec3(.24)*band(.88,.94,width,level)*visible*(.13+.87*grazing);
        // Recessed end of the stopper is seen through the heavy rolled lip.
        float lip=band(170.8,173.,.45,y)+band(179.4,181.,.26,y);
        float plug=smoothstep(165.,168.,y)*smoothstep(.35,.76,angle);
        vec3 cork=texture2D(oakMap,vec2(uv.x,fract(y*.014))).rgb;
        transmitted=mix(transmitted,cork*.68+.07*rough,plug*.93);
        transmitted*=1.-.49*lip;
        // Caustic at the thick rounded heel, with warm bounce from the oak
        // only when the two parts are together.
        float bottom=1.-smoothstep(27.,35.,farP.y);
        float heel=1.-smoothstep(30.,38.,y);
        vec3 floorLight=mix(vec3(.69,.568,.386),vec3(.89,.898,.876),lift);
        transmitted=mix(transmitted,floorLight*(.86+.25*transmitted),bottom*.76);
        float arch=y+.0007*p.x*p.x+.09*sin(.195*p.x+.03*p.z);
        transmitted*=1.-heel*(.26+.18*sin(1.73*arch)+.055*sin(4.4*arch));
        transmitted+=vec3(.24)*band(31.5,32.4,.48,arch);
        float wallBand=band(.255,.39,.036,angle)*band(30.,143.,6.,y);
        float thickness=(1.+heel*5.+travel*.007)/max(angle,.24);
        transmitted*=exp(-vec3(.024,.012,.020)*thickness);
        transmitted*=1.-.22*wallBand;
        transmitted+=vec3(.042,.039,.037)*band(35.,132.,16.,y);
        float critical=1.-pow(1.51,2.)*(1.-pow(abs(dot(r3,farN)),2.));
        transmitted+=.13*band(-.035,.035,.038,critical);
        transmitted+=.08*band(.39,.45,.028,angle);
        transmitted+=.018*sin(.114*p.x+.04*y)*sin(.105*p.z-.027*y)+rough*.036;
        transmitted*=.48+.52*smoothstep(.04,.5,angle);
        vec3 c=mix(transmitted,bounce,fresnel);
        // Dark return in the far side of the liquid surface and a brighter
        // crease where the side turns into the shoulder.
        c*=1.-.46*water;
        c+=.12*band(.38,.4,.022,angle)*band(42.,135.,14.,y);
        c+=max(bounce-1.,vec3(0.))*.044;
        c+=.045*pow(1.-angle,3.);
        // Preserve the softness of the large strip reflection in highlights.
        c=min(c,vec3(.89))+.11*(1.-exp(-max(vec3(0.),c-.89)*9.));
        gl_FragColor=vec4(c,1.);
      }
    `,
  });
}
