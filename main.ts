f=require('fs'),p=f.globSync('/input/*')[0]
f.writeFileSync(`/output${p.slice(6,-2)}out`,`${f.readFileSync(p)}`.replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))