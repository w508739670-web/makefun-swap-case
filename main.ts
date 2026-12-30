// Swap ASCII case: reads /input/<id>.in, writes /output/<id>.out
import{readdirSync,readFileSync,writeFileSync,mkdirSync}from"fs";
const d=process.env.MAKEFUN_INPUT_DIR||"/input",o=process.env.MAKEFUN_OUTPUT_DIR||"/output";
const f=readdirSync(d).filter(x=>x.endsWith(".in")).sort()[0]||readdirSync(d).sort()[0];
const t=f?readFileSync(d+"/"+f,"utf8"):"";
let ls=t.split("\n");if(ls[ls.length-1]==="")ls.pop();
const r=ls.map(l=>l.replace(/[a-zA-Z]/g,c=>c<="Z"?c.toLowerCase():c.toUpperCase()));
mkdirSync(o,{recursive:true});writeFileSync(o+"/"+(f?f.replace(/\.in$/,".out"):"entry.out"),r.join("\n")+"\n");
