import React from "react";
import {AbsoluteFill,interpolate,useCurrentFrame,useVideoConfig} from "remotion";
export type RenderScene={title:string;english:string;darija:string;durationSeconds:number;kind:string;visualUrl?:string;onScreenText?:string[]};
export type VideoProps={title:string;scenes:RenderScene[]};
const palette=["#eaf4e9","#f5eadb","#e9e8fa","#e5f0f2"];
export const LessonVideo:React.FC<VideoProps>=({title,scenes})=>{
 const frame=useCurrentFrame();const {fps}=useVideoConfig();const seconds=frame/fps;let elapsed=0;let active=scenes[0];let local=0;
 for(const scene of scenes){if(seconds<elapsed+scene.durationSeconds){active=scene;local=seconds-elapsed;break;}elapsed+=scene.durationSeconds;active=scene;local=scene.durationSeconds;}
 const opacity=interpolate(local,[0,.35,.8],[0,1,1],{extrapolateRight:"clamp"});const lift=interpolate(local,[0,.7],[32,0],{extrapolateRight:"clamp"});const idx=Math.max(0,scenes.indexOf(active));const words=active.onScreenText?.[0]||active.title;
 return <AbsoluteFill style={{background:palette[idx%palette.length],color:"#24392d",fontFamily:"Arial,sans-serif",padding:76,justifyContent:"space-between",overflow:"hidden"}}>
 <div style={{display:"flex",justifyContent:"space-between",fontSize:22,letterSpacing:4,fontWeight:700,opacity:.65}}><span>FHAM ENGLISH</span><span>ENGLISH · DARIJA</span></div>
 <div style={{opacity,transform:`translateY(${lift}px)`}}>
 <div style={{fontSize:24,fontWeight:700,letterSpacing:5,color:"#548064",marginBottom:25}}>{active.kind.toUpperCase()}</div>
 <div style={{fontSize:72,lineHeight:1.08,fontWeight:800,letterSpacing:-3,marginBottom:28}}>{words}</div>
 {active.visualUrl?<img src={active.visualUrl} style={{width:"100%",height:540,objectFit:"cover",borderRadius:32,marginBottom:24}}/>:<div style={{height:240,borderRadius:32,background:"linear-gradient(135deg,#c9e9d1,#eee8ff)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:120,fontWeight:900,color:"#397a52",marginBottom:24}}>✦</div>}
 <div style={{borderRadius:25,background:"#ffffffd9",padding:26,fontSize:30,lineHeight:1.35,marginBottom:16}}>{active.english}</div>
 <div style={{borderRadius:25,background:"#d0e9d7",padding:26,fontSize:28,lineHeight:1.45,textAlign:"right",direction:"rtl"}}>{active.darija}</div>
 </div>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"end"}}><span style={{fontSize:22,fontWeight:700}}>{title}</span><span style={{fontSize:20}}>LEARN IT. LIVE IT.</span></div>
 </AbsoluteFill>;
};
