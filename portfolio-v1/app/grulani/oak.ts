import { ShaderMaterial, type Texture } from "three";

// Millimetre coordinates keep the pores the same size across the carved
// foot, its rolled lip and the much smaller turned stopper.
export function carvedOak(oak: Texture, aperture: Texture) {
  return new ShaderMaterial({
    uniforms: { oak: { value: oak }, aperture: { value: aperture }, lift: { value: 0 } },
    vertexShader: `
    varying vec3 p,n,eye;
    varying mat3 world;
    void main(){
      p=position;n=normal;
      world=mat3(modelMatrix);
      eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }
   `,
    fragmentShader: `
    varying vec3 p,n,eye;
    varying mat3 world;
    uniform sampler2D oak,aperture;
    uniform float lift;
    void main(){
      float cap=step(150.,p.y);
      vec3 local=p-vec3(0.,cap*183.,0.);
      vec3 N=normalize(n);
      vec3 V=world*normalize(eye-p);
      float radial=length(p.xz);
      // The shallow crown flows into the rolled edge of the stopper.
      float crown=smoothstep(196.7,196.895,p.y);
      vec3 dome=normalize(vec3(p.x*.011,1.,p.z*.011));
      N=normalize(mix(N,dome,crown*smoothstep(11.25,11.9,radial)));
      N=normalize(N+vec3(p.x,0.,p.z)*.011*crown*(1.-smoothstep(11.25,11.9,radial)));
      // The plinth is cut across a pale, closely grained block. The
      // stopper is turned along the grain so pores run up its side and
      // a short piece of end grain appears on the crown.
      float u=local.x+.27*local.z;
      float v=.94*local.y+.09*local.z+.0024*u*u-.045*u;
      float radialCut=length(vec2(local.x+48.,local.z-6.));
      float annular=radialCut-48.+.037*local.y+.18*sin(.71*local.z);
      float side=1.-smoothstep(.26,.88,abs(N.y));
      float U=mix(u,mix(local.z+.24*local.x,local.y,side),cap);
      float Vgrain=mix(v,annular,cap);
      vec2 uv=vec2(U,Vgrain)*mix(vec2(.0064,.0102),vec2(.014,.019),cap)+vec2(.51,.28);
      vec3 grain=texture2D(oak,uv).rgb;
      float fine=texture2D(oak,fract(uv*vec2(2.07,2.4)+.231)).g;
      float pores=texture2D(oak,fract(uv*vec2(5.2,6.1)+.46)).r;
      float late=sin(Vgrain*1.35+.32*sin(.25*U)+grain.g*4.);
      float stripe=sin(Vgrain*.64+.37*sin(.32*U)+.51*late);
      float figure=(grain.g-.68)*.53+(fine-.68)*.21+(pores-.78)*.22;
      vec3 wood=mix(vec3(.871,.664,.501),vec3(.821,.67,.566),cap);
      wood+=figure*vec3(.77,.94,1.02)+.027*late+mix(.021,.038,cap)*stripe;
      wood-=vec3(.056,.076,.085)*smoothstep(.87,1.,late)*(.5+fine);
      wood+=cap*.039*smoothstep(193.,196.7,p.y);
      float height=grain.g+fine*.48+pores*.28;
      vec3 dx=dFdx(local),dy=dFdy(local);
      vec3 t=cross(dy,N),b=cross(N,dx);
      float det=dot(dx,t);
      vec3 normal=world*normalize(N-.16*sign(det)*(dFdx(height)*t+dFdy(height)*b)/max(.001,abs(det)));
      vec3 key=normalize(vec3(-.69,.86,1.));
      vec3 edge=normalize(vec3(.84,.34,-.67));
      float diffuse=.69+.338*max(0.,dot(normal,key))+.20*max(0.,dot(normal,edge))+.068*normal.y;
      diffuse+=.078*(1.-cap)*(.65+.35*normal.z)+.047*cap*side;
      float sheen=pow(max(0.,dot(normal,normalize(V+key))),18.);
      // Occlusion under the lip, and inside the oval where the vessel rests.
      float foot=1.-smoothstep(16.8,20.2,p.y);
      float cover=1.-foot*.115*smoothstep(0.,18.,p.y);
      cover*=.65+.35*smoothstep(-.97,.1,normal.y);
      float well=(1.-smoothstep(.85,1.06,length(p.xz/vec2(58.,26.))))*step(20.,p.y)*(1.-cap);
      cover*=1.-well*mix(.56,.17,lift);
      cover*=.81+.19*smoothstep(-.3,2.4,p.y);
      cover*=1.-cap*.29*(1.-smoothstep(181.,183.,p.y));
      // Light falls off at the foot of the cut. The floor, bevel and
      // turned outer rim share the same uninterrupted timber coordinates.
      // Project the key through the vector opening onto the recessed
      // floor. Only the light is attenuated when the sidewall blocks it.
      if(p.y>196.25 && p.y<196.89 && radial<11.5) {
        vec3 ray=transpose(world)*key;
        vec2 opening=p.xz+(196.9-p.y)*ray.xz/ray.y;
        vec2 at=opening/vec2(21.156,-17.876)+.5;
        float light=textureLod(aperture,at,1.).a;
        float shadow=(1.-light)*(1.-smoothstep(196.31,196.86,p.y));
        cover*=1.-.31*shadow;
      }
      gl_FragColor=vec4((wood*diffuse+sheen*.085)*cover,1.);
    }
   `,
  });
}
