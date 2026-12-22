import {NextResponse} from "next/server";
export const runtime="nodejs";
export const maxDuration=60;
export async function POST(req:Request){try{
const key=process.env.ELEVENLABS_API_KEY;if(!key)return NextResponse.json({error:"ElevenLabs is not configured. Add ELEVENLABS_API_KEY to Worker secrets."},{status:503});
const {text,language="en",voiceId}=await req.json();if(typeof text!=="string"||!text.trim())return NextResponse.json({error:"Narration text is required."},{status:400});
const chosen=String(voiceId||(language==="ary"?process.env.ELEVENLABS_VOICE_ID_ARY:process.env.ELEVENLABS_VOICE_ID_EN)||"");if(!chosen)return NextResponse.json({error:"Set the ElevenLabs voice ID for this language in Worker secrets."},{status:503});
const response=await fetch("https://api.elevenlabs.io/v1/text-to-speech/"+encodeURIComponent(chosen),{method:"POST",headers:{"xi-api-key":key,"content-type":"application/json","accept":"audio/mpeg"},body:JSON.stringify({text,model_id:process.env.ELEVENLABS_MODEL_ID||"eleven_multilingual_v2",voice_settings:{stability:.48,similarity_boost:.78,style:.2,use_speaker_boost:true}})});
if(!response.ok){const detail=await response.text();return NextResponse.json({error:"ElevenLabs request failed: "+detail.slice(0,400)},{status:502});}
return new NextResponse(await response.arrayBuffer(),{headers:{"content-type":"audio/mpeg","content-disposition":"inline; filename=narration.mp3","cache-control":"no-store"}});
}catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Voice generation failed."},{status:502});}}
