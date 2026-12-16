import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
export type RenderScene={title:string;english:string;darija:string;durationSeconds:number;kind:string};
export type VideoProps={title:string;scenes:RenderScene[]};
const palette=["#eaf4e9","#f5eadb","#e9e8fa","#e5f0f2"];
export const LessonVideo:React.FC<VideoProps>=({title,scenes})=>{
 const frame=useCurrentFrame();const {fps}=useVideoConfig();const seconds=frame/fps;let elapsed=0;let active=scenes[0];let local=0;
 for(const scene of scenes){if(seconds<elapsed+scene.durationSeconds){active=scene;local=seconds-elapsed;break;}elapsed+=scene.durationSeconds;active=scene;local=scene.durationSeconds;}
 const opacity=interpolate(local,[0,.35,.8],[0,1,1],{extrapolateRight:"clamp"});const lift=interpolate(local,[0,.7],[32,0],{extrapolateRight:"clamp"});const idx=Math.max(0,scenes.indexOf(active));
 return <AbsoluteFill style={{background:palette[idx%palette.length],color:"#24392d",fontFamily:"Arial, sans-serif",padding:86,justifyContent:"space-between"}}>
 <div style={{display:"flex",justifyContent:"space-between",fontSize:23,letterSpacing:4,fontWeight:700,opacity:.65}}><span>LESSON STUDIO</span><span>ENGLISH · DARIJA</span></div>
 <div style={{opacity,transform:`translateY(${lift}px)`}}><div style={{fontSize:24,fontWeight:700,letterSpacing:5,color:"#548064",marginBottom:28}}>{active.kind.toUpperCase()}</div><div style={{fontSize:76,lineHeight:1.08,fontWeight:800,letterSpacing:-3,marginBottom:42}}>{active.title}</div><div style={{borderRadius:30,background:"#ffffffa8",padding:34,fontSize:34,lineHeight:1.4,marginBottom:20}}>{active.english}</div><div style={{borderRadius:30,background:"#d0e9d7",padding:34,fontSize:31,lineHeight:1.5,textAlign:"right",direction:"rtl"}}>{active.darija}</div></div>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"end"}}><span style={{fontSize:24,fontWeight:700}}>{title}</span><span style={{fontSize:21}}>LEARN IT. LIVE IT.</span></div></AbsoluteFill>;
};
