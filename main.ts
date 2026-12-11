a=require('fs'),d=a.readdirSync(i='/input')[0],p=i+'/'+d,s=(a.readFileSync(p)+'').replace(/([A-Z])\1*/g,(m,c)=>m.length+c).replace(/^.*\n/,'')
a.mkdirSync(o='/output',{recursive:!0}),a.writeFileSync(o+'/'+d.slice(0,-2)+'out',s)
