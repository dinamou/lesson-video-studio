import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs/promises";
async function main(){const entry=path.resolve("src/index.ts");const output=path.resolve("../../output/sample-lesson.mp4");await fs.mkdir(path.dirname(output),{recursive:true});const serveUrl=await bundle({entryPoint:entry,webpackOverride:config=>config});const composition=await selectComposition({serveUrl,id:"LessonVideo"});await renderMedia({composition,serveUrl,codec:"h264",outputLocation:output,onProgress:({progress})=>process.stdout.write(`\rRendering ${Math.round(progress*100)}% `)});process.stdout.write(`\nRendered: ${output}\n`);}
main().catch(error=>{console.error(error);process.exit(1);});
