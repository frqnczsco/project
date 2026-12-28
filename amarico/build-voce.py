#!/usr/bin/env python3
"""Genera voce.mp3 + voce.json: voce naturale con il modello facebook/mms-tts-amh (licenza CC-BY-NC 4.0, solo uso non commerciale).
Le parole isolate vengono dette dentro una frase e ritagliate con le durate del modello: da sole perdono l'inizio.
Uso: python3 build-voce.py CARTELLA_MODELLO   (servono torch, transformers, uroman, node, ffmpeg)"""
import json, re, subprocess, sys
import numpy as np, torch, uroman
from multiprocessing import Pool
from transformers import VitsModel

JS = r"""const s=require('fs').readFileSync('data.js','utf8');
const r=new Function(s+';return {U,DLG,VERBI,OGG,PERS,SUONI,TM:{"nägä":"ነገ","tənant":"ትናንት"},coniuga}')();const o={};
r.U.forEach(u=>['w','s'].forEach(k=>u[k].forEach(x=>o[x[0]]=x[1])));
for(const k in r.DLG)r.DLG[k][1].forEach(l=>{o[l[1]]=l[2];if(l[4])o[l[4]]=l[5]});
r.VERBI.forEach(v=>r.PERS.forEach((_,p)=>['pres','past'].forEach(t=>[0,1].forEach(n=>{const c=r.coniuga(v,p,t,n);o[c.la]??=c.am}))));
for(const x in r.OGG)o[x]??=r.OGG[x][0];r.SUONI.forEach(x=>o[x[3]]??=x[4]);
console.log(JSON.stringify(o))"""


G = {}
def init(mdl):
    torch.set_num_threads(1)
    G['vocab'] = json.load(open(mdl + '/vocab.json')); G['ur'] = uroman.Uroman(); m = G['m'] = VitsModel.from_pretrained(mdl).eval()
    m.noise_scale = m.noise_scale_duration = 0.5
    m.duration_predictor.register_forward_hook(lambda _, i, o: G.__setitem__('d', o))

def rom(s):
    t = str(G['ur'].romanize_string(re.sub('[፣።?!.,]', ' ', s), lcode='amh')).lower()
    return re.sub(r'\s+', ' ', ''.join(c for c in t if c in G['vocab'] or c == ' ')).strip()

def run(t, rate):
    m = G['m']; seq = [0]
    for c in t: seq += [G['vocab'][c], 0]
    m.speaking_rate = rate; torch.manual_seed(7)
    with torch.no_grad(): a = m(input_ids=torch.tensor([seq])).waveform[0].numpy()
    d = torch.ceil(torch.exp(G['d'][0, 0]) / rate).numpy()
    return a, np.concatenate([[0], np.cumsum(d)]) * int(np.prod(m.config.upsample_rates))

def clip(item):
    la, am = item; w = rom(am.replace('{N}', 'ማርኮ'))
    if len(am.split()) > 2: a = run(w, 0.85)[0]
    else:
        p = rom('እሱ ደግሞ'); a, e = run(p + ' ' + w + ' ' + rom('ነው አለ'), 0.8); s = len(p) + 1
        end = 2 * (s + len(w) - 1) + 2; a = a[int(e[2 * s]):int((e[end] + e[end + 1]) / 2)].copy()
        a[:200] *= np.linspace(0, 1, 200); a[-600:] *= np.linspace(1, 0, 600)
    pcm = (np.clip(a, -1, 1) * 32767).astype('<i2').tobytes()
    return subprocess.run(['ffmpeg', '-v', 'error', '-f', 's16le', '-ar', '16000', '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-18', '-ar', '22050', '-ac', '1', '-b:a', '32k',
        '-write_xing', '0', '-id3v2_version', '0', '-f', 'mp3', '-'], input=pcm, check=True, capture_output=True).stdout

if __name__ == '__main__':
    words = json.loads(subprocess.check_output(['node', '-e', JS]))
    with Pool(4, init, (sys.argv[1],)) as p: clips = p.map(clip, words.items(), chunksize=8)
    idx, off = {}, 0
    with open('voce.mp3', 'wb') as f:
        for la, c in zip(words, clips): idx[la] = [off, len(c)]; off += len(c); f.write(c)
    json.dump(idx, open('voce.json', 'w'), ensure_ascii=False)
    print(len(clips), 'clip', off // 1024, 'KB')
