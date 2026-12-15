import { cut } from "./bottleGeometry";
import { ShaderMaterial, type Vector3, type Texture } from "three";

// Direct lighting from a virtual photo studio, evaluated per fragment. Trace
// the second intersection in bottle space so the far face still bends light
// when the bottle is seen edge on. The neck and shoulder use local radii.
export function blownGlass(paper: Texture, oak: Texture, swing: Vector3, lighting: Texture | null) {
  return new ShaderMaterial({
    uniforms: {
      swing: { value: swing },
      turn: { value: 0 },
      field: { value: lighting },
      weight: { value: 0 },
      surge: { value: 0 },
      paperMap: { value: paper },
      oakMap: { value: oak },
      lift: { value: 0 },
    },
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
      uniform float lift, surge, turn, weight;
      uniform sampler2D field;

      // Project each point on the moving vessel into a neighbouring Cycles
      // camera. The two samples agree in object space through a full turn.
      vec4 capture(float index, vec3 point) {
        float a=index*.130899694-.785398163;
        float x=dot(point.xz,vec2(cos(a),sin(a)));
        float z=dot(point.xz,vec2(-sin(a),cos(a)));
        float y=point.y-98.;
        float depth=536.-(.971338*z+.237703*y);
        vec2 st=.5+vec2(x/.75,.971338*y-.237703*z)/(.4433893*depth);
        vec2 tile=vec2(mod(index,8.),5.-floor(mod(index,48.)/8.));
        return texture2D(field,(tile+clamp(st,.002,.998))/vec2(8.,6.));
      }
      uniform vec3 swing;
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
        float crown=${cut.archRadius.toFixed(1)}-length(vec2(q.z-6.4,y-${cut.archY}));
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
        // Long, non-periodic folds on the inside of the blown wall.
        float waves=sin(.134*p.x+.088*y+.046*p.z)+.59*sin(.211*y-.167*p.z+.048*p.x)
          +.33*sin(.428*p.x+.342*p.z-.081*y)+rough*.18;
        vec3 folds=sin(.28*p.zxy+.136*p.xyz+waves)+.34*sin(.73*p.yzx+.62*p.zxy);
        vec3 N=normalize(n+ripple+.009*folds+.016*rough);
        float angle=max(0.,dot(-incident,N));
        float fresnel=.042+.958*pow(1.-angle,5.);
        vec3 bounce=studio(world*reflect(incident,N));
        float neck=smoothstep(143.,165.,y);
        vec2 radius=mix(vec2(64.,32.),vec2(14.),neck);
        float wall=2.87+.34*waves+1.4*smoothstep(170.,172.,y)+2.4*(1.-smoothstep(29.,41.,y));
        vec2 inside=radius-wall+vec2(.34,-.29)*waves;
        vec2 axis=vec2(46.3,24.9);
        vec2 bias=vec2(.43,.085);
        vec2 rim=p.xz/axis;
        float contact=surge*(.64+dot(bias,rim/max(1.,length(rim))));
        float fill=1.-smoothstep(147.5,148.7,y-dot(swing.xy,rim)-contact);
        vec3 r1=refract(incident,N,1./1.51);
        vec3 entry=p+r1*(wall/max(.36,dot(-r1,N)));
        vec3 innerN=normalize(mix(N,normalAt(entry,inside),band(30.,128.,7.,y)*.8)+.026*folds);
        float index=mix(1.,1.36,fill);
        vec3 r2=refract(r1,normalize(innerN),1.51/index);
        if(dot(r2,r2)<.01)r2=reflect(r1,innerN);
        float travel=chord(entry.xz,r2.xz,inside);
        vec3 through=entry+travel*r2;
        vec3 returnN=normalize(normalAt(through,inside)+.023*sin(.257*through.yzx+waves)+.014*folds);
        vec3 r3=refract(r2,-returnN,index/1.51);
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
        // Intersect each eye ray with the free surface in bottle space.
        // Its footprint changes as the contact line climbs the shoulder.
        vec2 slope=swing.xy/axis;
        float denom=incident.y-dot(slope,incident.xz);
        float rayLength=(148.1+dot(slope,p.xz)-y)/(abs(denom)<.001?.001:denom);
        vec2 sampleAt=(p.xz+incident.xz*rayLength)/axis;
        // One correction for torsion and the small return wave at the rim.
        vec2 q=clamp(sampleAt,vec2(-1.),vec2(1.));
        float wobble=2.*swing.z*q.x*q.y+.14*dot(swing.xy,sin(4.6*q));
        vec2 gradient=slope+(2.*swing.z*q.yx+.644*swing.xy*cos(4.6*q))/axis;
        // Same zero-mean bowl used for the rendered cover. Re-evaluate
        // the normal after finding the hit so highlights follow the wave.
        vec2 radial=sampleAt/max(1.,length(sampleAt));
        wobble+=surge*(.64*(2.*dot(radial,radial)-1.)+dot(radial,bias));
        vec2 bendSlope=surge*(2.56*radial+bias)/axis;
        float d=incident.y-dot(gradient+bendSlope,incident.xz);
        rayLength+=wobble/(abs(d)<.04?(d<0.?-.04:.04):d);
        vec2 corrected=(p.xz+incident.xz*rayLength)/axis;
        gradient+=surge*(2.56*corrected/max(1.,length(corrected))+bias)/axis;
        vec2 at=p.xz+incident.xz*rayLength;
        float planeY=y+incident.y*rayLength;
        vec2 radiusAtLevel=axis-clamp(planeY-148.1,-5.,5.)*vec2(2.55,1.02);
        vec2 hit=at/radiusAtLevel;
        float level=length(hit)+.011*sin(at.x*.35+at.y*.08)+.007*sin(at.y*.76-at.x*.18)
          +.018*sin(.197*at.y-.074*at.x)+.003*waves;
        float width=clamp(.65*fwidth(level),.003,.095);
        float visible=step(-.8,rayLength)*(1.-smoothstep(102.,115.,rayLength));
        float line=visible*(1.-smoothstep(.995-width,1.+width,level));
        float water=visible*band(.974,1.003,width,level);
        vec3 surfaceN=normalize(vec3(-gradient.x,1.,-gradient.y)-
          vec3(hit.x,0.,hit.y)*.17*smoothstep(.90,1.,level));
        vec3 waterRay=refract(incident,surfaceN,1./1.36);
        vec3 reflected=studio(world*reflect(incident,surfaceN));
        float grazing=pow(1.-clamp(abs(dot(surfaceN,incident)),0.,1.),4.);
        // Refracted shoulder and distorted return from the far wall beneath
        // the meniscus. Imperfections follow the bottle as the liquid moves.
        vec2 floorUV=(at+waterRay.xz*28.)/vec2(58.,30.);
        float bend=length(floorUV)+.045*sin(.32*at.x+.47*at.y)+.018*sin(.71*at.x-.31*at.y)+rough*.23;
        vec3 pool=mix(vec3(.665,.683,.591),vec3(.817,.835,.764),smoothstep(.22,.85,bend));
        pool-=vec3(.21,.22,.186)*band(.82,1.,.04,bend);
        pool+=vec3(.084,.122,.115)*band(.65,.73,.041,bend);
        pool=mix(pool,min(reflected,vec3(1.15)),.11+.49*grazing);
        transmitted=mix(transmitted,pool,line*.86);
        transmitted+=vec3(.29)*band(.924,.954,width,level)*visible;
        transmitted*=1.-.52*water;
        // Recessed end of the stopper is seen through the heavy rolled lip.
        float lip=band(170.8,173.,.45,y)+band(179.4,181.,.26,y);
        float plug=smoothstep(165.,168.,y)*smoothstep(.35,.76,angle);
        vec3 cork=texture2D(oakMap,vec2(uv.x,fract(y*.014))).rgb;
        transmitted=mix(transmitted,cork*.68+.07*rough,plug*.93);
        transmitted*=1.-.49*lip;
        // The thick return at the bottom contains a second, hand-blown
        // outline. Its top follows the glass, not the flat underside of
        // the timber. Light traverses a longer green path near both edges.
        float rimY=34.55+.68*sin(.085*p.x+.049*p.z)+.31*sin(.205*p.z-.137*p.x)+.075*sin(.64*p.x);
        float lower=y-rimY;
        float heel=1.-smoothstep(-.55,1.55,lower);
        float farHeel=1.-smoothstep(30.,36.,farP.y+waves);
        vec3 floorLight=mix(vec3(.77,.76,.693),vec3(.84,.88,.84),lift);
        transmitted=mix(transmitted,floorLight*(.73+.26*transmitted),farHeel*.49);
        float caustic=.5+.5*sin(p.z*.17+p.x*.15+.67*sin(p.x*.31)+rough*1.7);
        vec3 dense=mix(vec3(.144,.183,.131),vec3(.47,.597,.522),caustic*.54+.28*angle);
        transmitted=mix(transmitted,dense+vec3(.09*lift),heel*.77);
        transmitted+=vec3(.20,.235,.215)*band(-1.27,-.78,.31,lower)*(.46+caustic);
        transmitted+=vec3(.095,.164,.147)*band(-.25,.25,.13,lower);
        float glint=band(-5.4,-4.92,.17,lower+.18*waves);
        transmitted+=vec3(.27,.34,.31)*glint*(.48+.85*caustic);
        transmitted*=1.-.22*band(-3.2,-2.14,.32,lower);
        float wallBand=band(.255,.39,.036,angle)*band(30.,143.,6.,y);
        float thickness=(1.+heel*5.+travel*.007)/max(angle,.24);
        transmitted*=exp(-vec3(.029,.014,.025)*thickness);
        float shoulder=band(131.,157.,5.,y);
        float returnLight=dot(world*normalize(N+folds*.013),normalize(vec3(.82,.18,.46)));
        float shade=smoothstep(.60,.99,returnLight+.031*waves)*smoothstep(120.,140.,y);
        transmitted*=1.-vec3(.48,.382,.43)*shade*shoulder*(1.-line);
        transmitted+=vec3(.102)*band(.75,.82,.031,returnLight)*shoulder*(1.-line);
        transmitted+=.017*shoulder*waves;
        transmitted*=1.-.22*wallBand;
        transmitted+=vec3(.071,.064,.061)*band(37.,132.,15.,y);
        transmitted*=1.-vec3(.20,.17,.19)*smoothstep(.85,1.04,returnLight+.031*folds.x)*band(123.,147.,10.,y);
        float critical=1.-pow(1.51,2.)*(1.-pow(abs(dot(r3,farN)),2.));
        transmitted+=.13*band(-.035,.035,.038,critical);
        transmitted+=.08*band(.39,.45,.028,angle);
        transmitted+=.018*sin(.114*p.x+.04*y)*sin(.105*p.z-.027*y)+rough*.036;
        transmitted*=.48+.52*smoothstep(.04,.5,angle);
        // Thick glass softens the return of the long light box over the liquid.
        vec3 c=mix(transmitted,bounce,fresnel*(1.-line*.81));
        float farSide=dot(hit,normalize(incident.xz+vec2(.0001)));
        float shoulderReturn=farSide+.11*hit.x+.048*waves+.021*sin(.65*at.x)
          +dot(gradient,vec2(.72,1.31))+.045*swing.z*hit.x;
        float neckShadow=band(.48,.71,.036,shoulderReturn+.17*hit.x*hit.x);
        float edgeReturn=band(.53,.73,.041,shoulderReturn)*smoothstep(.42,.9,level);
        vec3 body=vec3(.673,.694,.601)+.027*waves+.048*rough;
        body=mix(body,pool,.51);
        body-=vec3(.29,.284,.265)*edgeReturn+vec3(.276,.266,.24)*neckShadow;
        body+=.057*sin(bend*6.+.77*waves)+.025*rough;
        body+=vec3(.22,.241,.205)*band(.17,.28,.036,shoulderReturn)*smoothstep(.2,.8,abs(hit.x));
        body+=vec3(.05,.101,.082)*band(.58,.68,.035,bend);
        c=mix(c,body,line*.76);
        c+=vec3(.125,.151,.117)*band(.89,.917,.017,level)*visible;
        // Dark return in the far side of the liquid surface and a brighter
        // crease where the side turns into the shoulder.
        c*=1.-.45*water;
        c+=.12*band(.38,.4,.022,angle)*band(42.,135.,14.,y);
        c+=max(bounce-1.,vec3(0.))*.044*(1.-line);
        c+=.045*pow(1.-angle,3.);
        // Preserve the softness of the large strip reflection in highlights.
        c=min(c,vec3(.89))+.11*(1.-exp(-max(vec3(0.),c-.89)*9.));
        // Keep the moving meniscus and the real-time ray solution for
        // steeper views, grazing angles and parts uncovered by lifting.
        if (weight>.001) {
          float index=floor(turn);
          float fraction=fract(turn);
          vec3 point=p;
          point.y-=band(135.,153.,6.,y)*(contact+dot(swing.xy,rim));
          vec4 left=capture(index,point);
          vec4 right=capture(index+1.,point);
          float l=(1.-fraction)*left.a;
          float r=fraction*right.a;
          vec3 illumination=(left.rgb*l+right.rgb*r)/max(.001,l+r);
          float mask=weight*smoothstep(.12,.95,l+r);
          mask*=1.-lift*(1.-smoothstep(27.,48.,y));
          mask*=1.-.54*max(line,water);
          c=mix(c,illumination,mask*.94);
        }
        gl_FragColor=vec4(c,1.);
      }
    `,
  });
}
