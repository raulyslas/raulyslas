import { ShaderMaterial, type Texture } from "three";

// Millimetre coordinates keep the pores the same size across the carved
// foot, its rolled lip and the much smaller turned stopper.
export function carvedOak(oak: Texture, stamp: Texture) {
  return new ShaderMaterial({
    uniforms: { oak: { value: oak }, stamp: { value: stamp }, lift: { value: 0 } },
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
    uniform sampler2D oak,stamp;
    uniform float lift;
    // The edge of the pressed emblem catches light from the opposite side.
    float depression(vec2 at) {
      return texture2D(stamp,at).a*step(0.,min(at.x,at.y))*step(max(at.x,at.y),1.);
    }
    void main(){
      float cap=step(150.,p.y);
      vec3 local=p-vec3(0.,cap*183.,0.);
      vec3 N=normalize(n);
      vec3 V=world*normalize(eye-p);
      // Trace a cut through the log. On a turned surface this exposes
      // tighter end grain at either end of the long axis.
      float u=local.x+.18*local.z;
      float v=length(vec2(local.y+26.,local.z-11.))-.08*u;
      vec2 uv=vec2(u,v-41.)/vec2(144.,124.)+.5;
      vec3 grain=texture2D(oak,uv).rgb;
      float fine=texture2D(oak,vec2(fract(.46+u/53.),fract(.24+v/65.))).g;
      float ring=.12*sin(v*1.35+.44*sin(u*.12)+grain.g*4.)+.06*cos(v*5.7);
      float end=pow(abs(N.x),3.);
      vec3 wood=(grain-.6)*.71+vec3(.729,.58,.457);
      wood+=vec3(.086,.112,.127)*cap+(fine-.62)*.3;
      wood*=1.+ring*.21-.1*end;
      wood=mix(wood,vec3(dot(wood,vec3(.299,.587,.114))),.17+.09*cap);
      // Subtle tooling lines and the impression from the original stamp.
      vec2 seal=vec2(p.x,-p.z)/vec2(20.,17.)+.5;
      float mark=depression(seal)*smoothstep(195.5,196.9,p.y);
      vec2 bevel=vec2(depression(seal-vec2(.01,0.))-depression(seal+vec2(.01,0.)),depression(seal+vec2(0.,.012))-depression(seal-vec2(0.,.012)));
      N.xz+=bevel*smoothstep(195.5,196.9,p.y)*.45;
      wood*=1.-mark*.29;
      float height=grain.g+fine*.4;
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
      gl_FragColor=vec4((wood*diffuse+sheen*.085)*cover,1.);
    }
   `,
  });
}
