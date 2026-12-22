import {NextResponse} from "next/server";
export const runtime="nodejs";
export const maxDuration=120;
export async function POST(req:Request){try{
const key=process.env.GEMINI_API_KEY;if(!key)return NextResponse.json({error:"Gemini image generation is not configured. Add GEMINI_API_KEY to the Worker secrets."},{status:503});
const {prompt,aspectRatio="9:16"}=await req.json();if(typeof prompt!=="string"||!prompt.trim())return NextResponse.json({error:"A visual prompt is required."},{status:400});
const model=process.env.GEMINI_IMAGE_MODEL||"gemini-2.0-flash-preview-image-generation";
const response=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+model+":generateContent?key="+encodeURIComponent(key),{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({contents:[{role:"user",parts:[{text:prompt+" Create a premium, modern, playful educational visual for a short-form social video. Composition aspect ratio "+aspectRatio+". No text, no letters, no logos, no watermark."}]}],generationConfig:{responseModalities:["TEXT","IMAGE"]}})});
if(!response.ok){const detail=await response.text();return NextResponse.json({error:"Gemini image generation failed: "+detail.slice(0,500)},{status:502});}
const data=await response.json();const parts=data.candidates?.[0]?.content?.parts||[];const image=parts.find((p:any)=>p.inlineData?.data);if(!image)return NextResponse.json({error:"Gemini did not return an image. Try a more specific visual prompt."},{status:502});
return NextResponse.json({imageUrl:"data:"+(image.inlineData.mimeType||"image/png")+";base64,"+image.inlineData.data,mimeType:image.inlineData.mimeType||"image/png"});
}catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Image generation failed."},{status:502});}}
