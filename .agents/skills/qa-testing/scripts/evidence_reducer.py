#!/usr/bin/env python3
"""Deterministic bounded line evidence; not a screenshot/DOM universal reducer."""
import argparse, hashlib, json
from pathlib import Path


def reduce_file(source, limit=80, max_chars=500):
    if limit<0 or max_chars<1: raise ValueError('invalid evidence budget')
    raw=Path(source).read_bytes()
    try:
        decoded=raw.decode('utf-8'); decode_loss=False
    except UnicodeDecodeError:
        decoded=raw.decode('utf-8',errors='replace'); decode_loss=True
    lines=decoded.splitlines()
    # Head/tail selection is explicitly incomplete, never described as exhaustive.
    count=min(limit,len(lines));head=(count+1)//2
    indexes=list(range(head))+list(range(len(lines)-(count-head),len(lines)))
    fragments=[{'line':i+1,'text':lines[i][:max_chars],'truncated':len(lines[i])>max_chars} for i in indexes]
    loss=len(lines)>count or any(f['truncated'] for f in fragments) or decode_loss
    return {'schema':'evidence-reducer-1.0','status':'partial' if loss else 'ok','source_ref':str(Path(source).resolve()),'source_sha256':hashlib.sha256(raw).hexdigest(),'unit':'lines','total':len(lines),'included':count,'omitted':len(lines)-count,'summary':{'selection':'head-tail','max_chars_per_line':max_chars},'fragments':fragments,'loss_notes':['Middle lines may contain failures; long lines are truncated; invalid UTF-8 is replaced. Counts refer to selected lines, not characters.'],'expand_hint':'Read source_ref directly at the cited line range, or rerun with a larger --limit and --max-chars.'}

def main():
 p=argparse.ArgumentParser();p.add_argument('source');p.add_argument('--limit',type=int,default=80);p.add_argument('--max-chars',type=int,default=500);p.add_argument('--output');a=p.parse_args()
 try:d=reduce_file(a.source,a.limit,a.max_chars)
 except (OSError,ValueError) as e:d={'schema':'evidence-reducer-1.0','status':'error','source_ref':a.source,'total':None,'included':0,'omitted':None,'summary':{},'fragments':[],'loss_notes':[str(e)],'expand_hint':'Resolve the input error and rerun.'}
 text=json.dumps(d,ensure_ascii=False,indent=2)+'\n'
 if a.output:Path(a.output).write_text(text)
 else:print(text,end='')
 if d['status']=='error':raise SystemExit(1)
if __name__=='__main__':main()
