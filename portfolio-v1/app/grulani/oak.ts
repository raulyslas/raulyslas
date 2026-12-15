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
      // Trace a cut through the log. On a turned surface this exposes
      // tighter end grain at either end of the long axis.
      float u=local.x+.18*local.z;
      float v=length(vec2(local.y+26.,local.z-11.))-.08*u;
      float top=smoothstep(187.,195.,p.y);
      v=mix(v,40.+.92*p.z+.23*p.x+.19*(local.y-13.),top);
      vec2 uv=vec2(u,v-41.)/vec2(144.,124.)+.5;
      vec3 grain=texture2D(oak,uv).rgb;
      float fine=texture2D(oak,vec2(fract(.46+u/53.),fract(.24+v/65.))).g;
      float ring=.12*sin(v*1.35+.44*sin(u*.12)+grain.g*4.)+.06*cos(v*5.7);
      float end=pow(abs(N.x),3.);
      vec3 wood=(grain-.6)*.71+vec3(.729,.58,.457);
      wood+=vec3(.086,.112,.127)*cap+(fine-.62)*.3;
      wood*=1.+ring*.21-.1*end;
      wood=mix(wood,vec3(dot(wood,vec3(.299,.587,.114))),.17+.09*cap);
      float pores=texture2D(oak,fract(vec2(u+.27*v,v-.15*u)/vec2(16.,21.))).r;
      wood=mix(wood,vec3(.834,.708,.604)+(wood-vec3(.812,.706,.595))*.55+(pores-.68)*.22,cap);
      float height=grain.g+fine*.4+pores*.28*cap;
      vec3 dx=dFdx(local),dy=dFdy(local);
      vec3 t=cross(dy,N),b=cross(N,dx);
      float det=dot(dx,t);
      vec3 normal=world*normalize(N-.16*sign(det)*(dFdx(height)*t+dFdy(height)*b)/max(.001,abs(det)));
      vec3 key=normalize(vec3(-.69,.86,1.));
      vec3 edge=normalize(vec3(.84,.34,-.67));
      float diffuse=.57+.43*max(0.,dot(normal,key))+.24*max(0.,dot(normal,edge))+.08*normal.y;
      float sheen=pow(max(0.,dot(normal,normalize(V+key))),18.);
      // Occlusion under the lip, and inside the oval where the vessel rests.
      float foot=1.-smoothstep(17.,17.65,p.y);
      float cover=1.-foot*.45*smoothstep(0.,18.,p.y);
      cover*=.65+.35*smoothstep(-.97,.1,normal.y);
      float well=(1.-smoothstep(.85,1.06,length(p.xz/vec2(58.,26.))))*step(20.,p.y)*(1.-cap);
      cover*=1.-well*mix(.56,.17,lift);
      cover*=.64+.36*smoothstep(-.3,2.4,p.y);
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
