import React from "react";
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";

export type RenderScene = {
  title: string; english: string; darija: string; durationSeconds: number;
  kind: string; visualUrl?: string; onScreenText?: string[];
};
export type VideoProps = {title: string; scenes: RenderScene[]};

const ink = "#17233f";
const violet = "#7657e8";
const mint = "#b8f4dc";
const coral = "#ff806d";
const cream = "#fbf8f1";
const clamp = {extrapolateLeft:"clamp" as const, extrapolateRight:"clamp" as const};

const Kicker: React.FC<{children: React.ReactNode}> = ({children}) =>
  <div style={{fontSize:22,fontWeight:900,letterSpacing:5,color:violet,textTransform:"uppercase"}}>{children}</div>;

export const LessonVideo: React.FC<VideoProps> = ({title, scenes}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const seconds = frame / fps;
  let elapsed = 0;
  let active = scenes[0];
  let local = 0;
  let sceneIndex = 0;
  for (let i=0;i<scenes.length;i++) {
    const scene = scenes[i];
    if (seconds < elapsed + scene.durationSeconds) { active=scene; local=seconds-elapsed; sceneIndex=i; break; }
    elapsed += scene.durationSeconds; active=scene; local=scene.durationSeconds; sceneIndex=i;
  }
  if (!active) return <AbsoluteFill style={{background:cream}}/>;
  const sceneFrames = Math.max(1, active.durationSeconds * fps);
  const enter = spring({frame:Math.max(0,frame-Math.round((seconds-local)*fps)),fps,config:{damping:18,stiffness:100}});
  const fade = interpolate(local,[0,.28,.55],[0,1,1],clamp);
  const rise = interpolate(enter,[0,1],[65,0]);
  const progress = interpolate(frame,[0,Math.max(1,durationInFrames)],[0,100],clamp);
  const headline = active.onScreenText?.[0] || active.title;
  const isHook = /hook|intro/i.test(active.kind);
  const isPractice = /practice|quiz|question/i.test(active.kind);
  const accent = sceneIndex%3===0?coral:sceneIndex%3===1?violet:"#16a887";
  const visual = active.visualUrl;
  const titleSize = headline.length > 42 ? 66 : headline.length > 25 ? 78 : 96;

  return <AbsoluteFill style={{background:cream,color:ink,fontFamily:"Arial, Helvetica, sans-serif",overflow:"hidden"}}>
    <AbsoluteFill style={{background:"radial-gradient(circle at 88% 8%, #e8e1ff 0, transparent 30%), radial-gradient(circle at 5% 92%, #d9f8e9 0, transparent 28%), #fbf8f1"}}/>
    <div style={{position:"absolute",top:-180,right:-150,width:520,height:520,borderRadius:"50%",border:"3px solid #7657e81c"}}/>
    <div style={{position:"absolute",top:-90,right:-60,width:330,height:330,borderRadius:"50%",background:accent,opacity:.08}}/>
    <AbsoluteFill style={{padding:"70px 76px 58px",justifyContent:"space-between"}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{display:"flex",alignItems:"center",gap:16}}>
          <div style={{width:58,height:58,borderRadius:19,background:ink,color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:27,fontWeight:900}}>F.</div>
          <div><div style={{fontSize:24,fontWeight:900,letterSpacing:3}}>FHAM ENGLISH</div><div style={{fontSize:15,fontWeight:800,letterSpacing:4,color:"#77809a",marginTop:5}}>LEARN IT. LIVE IT.</div></div>
        </div>
        <div style={{background:"#ffffffc9",border:"2px solid #e9e5f2",borderRadius:30,padding:"15px 22px",fontSize:18,fontWeight:900,letterSpacing:2}}>ENGLISH <span style={{color:accent}}>+</span> DARIJA</div>
      </div>

      <div style={{opacity:fade,transform:`translateY(${rise}px)`,display:"flex",flexDirection:"column",gap:26}}>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <div style={{width:13,height:13,borderRadius:20,background:accent}}/>
          <Kicker>{active.kind || "LESSON"}</Kicker>
          <div style={{marginLeft:"auto",fontSize:19,fontWeight:900,color:"#8a8fa2"}}>{String(sceneIndex+1).padStart(2,"0")} / {String(scenes.length).padStart(2,"0")}</div>
        </div>
        <div style={{fontSize:titleSize,lineHeight:1.02,fontWeight:950,letterSpacing:-3,maxWidth:900}}>{headline}</div>

        {visual ? <div style={{height:560,borderRadius:42,overflow:"hidden",position:"relative",boxShadow:"0 24px 65px #28304a20",border:"7px solid white"}}>
          <img src={visual} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
          <div style={{position:"absolute",inset:0,background:"linear-gradient(0deg,#11182b80,transparent 55%)"}}/>
          <div style={{position:"absolute",left:30,bottom:25,background:"#ffffffed",padding:"14px 22px",borderRadius:18,fontSize:20,fontWeight:900}}>FHAM VISUAL STORY</div>
        </div> : <div style={{height:360,borderRadius:42,background:`linear-gradient(130deg,${accent} 0%, #f4dff0 100%)`,position:"relative",overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 24px 65px #28304a18"}}>
          <div style={{position:"absolute",width:300,height:300,borderRadius:"50%",border:"3px solid #ffffff70",left:-85,top:-110}}/>
          <div style={{position:"absolute",width:220,height:220,borderRadius:"50%",border:"3px solid #ffffff80",right:-55,bottom:-90}}/>
          <div style={{fontSize:isHook?180:145,fontWeight:950,color:"#fff",letterSpacing:-8,textShadow:"0 8px 25px #29304a25"}}>{isPractice?"?":isHook?"!":"Aa"}</div>
          <div style={{position:"absolute",right:35,top:30,background:"#ffffffdd",borderRadius:20,padding:"14px 20px",fontSize:18,fontWeight:900,color:ink}}>LET'S LEARN</div>
        </div>}

        <div style={{background:"#fff",borderRadius:30,padding:"28px 32px",boxShadow:"0 12px 38px #28304a0d",border:"2px solid #eeeaf3"}}>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}><span style={{background:"#eae5ff",color:violet,borderRadius:12,padding:"8px 13px",fontSize:16,fontWeight:900,letterSpacing:2}}>EN</span><span style={{fontSize:18,fontWeight:900,color:"#7c8194",letterSpacing:2}}>THE IDEA</span></div>
          <div style={{fontSize:31,lineHeight:1.3,fontWeight:700}}>{active.english}</div>
        </div>
        <div style={{background:"#e5f8ee",borderRadius:30,padding:"25px 32px",border:"2px solid #d2f0df"}}>
          <div style={{display:"flex",justifyContent:"flex-end",alignItems:"center",gap:12,marginBottom:10}}><span style={{fontSize:18,fontWeight:900,color:"#16845e",letterSpacing:2}}>ب الدارجة</span><span style={{background:"#c8efdc",color:"#16845e",borderRadius:12,padding:"8px 13px",fontSize:16,fontWeight:900}}>MA</span></div>
          <div dir="rtl" style={{fontSize:30,lineHeight:1.45,fontWeight:700,textAlign:"right"}}>{active.darija}</div>
        </div>
      </div>

      <div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:17,fontWeight:900,color:"#737b91",marginBottom:16}}><span>{title}</span><span>{Math.round(progress)}%</span></div>
        <div style={{height:9,background:"#e7e3ed",borderRadius:20,overflow:"hidden"}}><div style={{height:"100%",width:progress+"%",background:`linear-gradient(90deg,${violet},${accent})`,borderRadius:20}}/></div>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>;
};
