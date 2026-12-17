import React from "react";
import { Composition } from "remotion";
import { LessonVideo, VideoProps } from "./Composition";
const sampleProps:VideoProps={title:"Present Perfect",scenes:[
{kind:"Hook",title:"Have you ever lost something?",english:"Some experiences stay connected to the present.",darija:"كاينين تجارب وقعات فالماضي ولكن النتيجة ديالها باقية دابا.",durationSeconds:8},
{kind:"Concept",title:"Present Perfect",english:"Have or has + past participle. Use it for experiences and present results.",darija:"التركيب هو have أو has مع التصريف الثالث للفعل. كنستعملوه للتجارب والنتائج اللي باقية مرتبطة بالحاضر.",durationSeconds:14},
{kind:"Example",title:"I have lost my keys.",english:"I cannot open the door now. The past action has a result in the present.",darija:"ضيعت المفاتيح، ودابا ما نقدرش نحل الباب. النتيجة ديال الفعل باقية فالحاضر.",durationSeconds:12}]};
export const RemotionRoot:React.FC=()=> <Composition id="LessonVideo" component={LessonVideo} durationInFrames={Math.max(1,sampleProps.scenes.reduce((sum,scene)=>sum+scene.durationSeconds,0)*30)} fps={30} width={1080} height={1920} defaultProps={sampleProps} calculateMetadata={({props})=>({durationInFrames:Math.max(1,props.scenes.reduce((sum,scene)=>sum+scene.durationSeconds,0)*30)})}/>;
