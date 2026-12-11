import{readdirSync,readFileSync,writeFileSync,mkdirSync}from"node:fs";
const f=readdirSync("/input")[0],a=readFileSync("/input/"+f,"utf8").split("\n"),o=[];
for(let i=1;i<=+a[0];i++)o.push(a[i].replace(/([A-Z])\1*/g,(m,c)=>m.length+c));
mkdirSync("/output",{recursive:!0});
writeFileSync("/output/"+f.slice(0,-3)+".out",o.join("\n")+"\n");
