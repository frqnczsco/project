#!/usr/bin/env python3
"""Genera audio.mp3 + audio.json dalle parole di data.js con espeak-ng (voce amarica), passando la fonetica esatta.
Uso: python3 build-audio.py   (servono node, espeak-ng, ffmpeg)"""
import json,re,subprocess,tempfile,os
from concurrent.futures import ThreadPoolExecutor
JS=r"""const s=require('fs').readFileSync('data.js','utf8');
const r=new Function(s+';return {U,DLG,VERBI,OGG,PERS,SUONI,COPPIE,coniuga}')();const o=new Set();
r.U.forEach(u=>['w','s'].forEach(k=>u[k].forEach(x=>o.add(x[0]))));
for(const k in r.DLG)r.DLG[k][1].forEach(l=>{o.add(l[1]);l[4]&&o.add(l[4])});
r.VERBI.forEach(v=>r.PERS.forEach((_,p)=>['pres','past'].forEach(t=>[0,1].forEach(n=>o.add(r.coniuga(v,p,t,n).la)))));
Object.keys(r.OGG).forEach(x=>o.add(x));r.SUONI.forEach(x=>o.add(x[3]));r.COPPIE.forEach(c=>{o.add(c[0][0]);o.add(c[1][0])});
console.log(JSON.stringify([...o]))"""
words=json.loads(subprocess.check_output(['node','-e',JS]))
MAP={"ts'":"ts","ch'":"tS`",'sh':'S','ch':'tS','ṭ':'t`','q':'k`','ñ':'n^','j':'dZ','ä':'@','ə':'y','y':'j'}
RX=re.compile("ts'|ch'|sh|ch|.")
def phon(w):
    w=w.replace('{N}','marko').lower();out=[]
    for part in re.split(r'[,.!?]+',w):
        ws=[]
        for x in part.split():
            t=RX.findall(x);p=[];st=False
            if t[0] in 'aeiouäə':p.append('?')
            for i,c in enumerate(t):
                if c in 'aeiouäə' and not st:p.append("'");st=True
                if i+1<len(t) and t[i+1]==c and c not in 'aeiouäə':
                    p.append(MAP.get(c,c));continue
                p.append(MAP.get(c,c))
            ws.append(''.join(p))
        if ws:out.append(' '.join(ws))
    return ' _:: '.join(out)
def synth(w):
    f=tempfile.mktemp(suffix='.wav');m=f[:-3]+'mp3'
    subprocess.run(['espeak-ng','-v','am','-s','125','-p','42','-w',f,'[['+phon(w)+']]'],check=True)
    subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-af','silenceremove=start_periods=1:start_threshold=-50dB,loudnorm=I=-18','-ar','22050','-ac','1','-b:a','24k','-write_xing','0','-id3v2_version','0',m],check=True)
    d=open(m,'rb').read();os.remove(f);os.remove(m);return d
if __name__=='__main__':
    with ThreadPoolExecutor(8) as ex:clips=list(ex.map(synth,words))
    idx={};off=0
    with open('audio.mp3','wb') as f:
        for w,c in zip(words,clips):idx[w]=[off,len(c)];off+=len(c);f.write(c)
    json.dump(idx,open('audio.json','w'),ensure_ascii=False)
    print(len(words),'clip',off//1024,'KB')
