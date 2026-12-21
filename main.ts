S=require('fs');[f]=S.globSync`/input/*`
S.writeFileSync('/out'+f.slice(3,-2)+'out',(S.readFileSync(f)+'').match(/.+/g).map((r,i)=>[r.split`	`[1].replace(/\d+/g,m=>m.padStart(99,0))+'\0',i+1e4,r]).sort().map(x=>x[2]+`
`).join``)