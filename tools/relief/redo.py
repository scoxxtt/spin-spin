# v0.76.1 portrait relief: raw depth (da_<id>.npz from a depth model, see branch notes) + FACE -> art/depth/<id>.webp. The head is laid as one round volume so faces never skew.
import cv2,numpy as np,re,sys,os
R='/home/claude/spin-spin/'; h=open(R+'index.html',encoding='utf8').read(); F=eval(re.sub(r'(\w+):',r'"\1":',re.search(r'const FACE = (\{.*?\});',h).group(1)))
g=lambda a,s:cv2.GaussianBlur(np.asarray(a,np.float32),(0,0),s); el=lambda r:cv2.getStructuringElement(2,(2*r+1,2*r+1)); yy,xx=np.mgrid[:256,:256].astype(np.float32)
HUM='jack erin assassin berserker chrono david dj guardian hunter mage maiden nova raven rex rider theseus undead tesla gomaru tsubame chihaya arashi bokusen miyabi muga'.split(); NOF=['twins','spam']
ONLY=sys.argv[1:]
for i,(fx,fy,fr) in F.items():
    if ONLY and i not in ONLY: continue
    if not os.path.exists('/tmp/dp/da_'+i+'.npz'): print('no',i); continue
    d=np.load('/tmp/dp/da_'+i+'.npz')['d']; d=cv2.resize(((d-d.min())/(d.max()-d.min())).astype(np.float32),(256,256),interpolation=cv2.INTER_AREA)
    A8=cv2.imread('/tmp/dp/depth_old/'+i+'.webp',0)[256:]; k=(A8>127).astype(np.uint8); er=cv2.erode(k,np.ones((5,5),np.uint8)); er=er if er.sum()>500 else k
    lo,hi=np.percentile(d[er>0],[3,99]); q=np.clip((d-lo)/(hi-lo),0,1); v=np.sort(q[er>0]); q=.6*q+.4*np.interp(q,v,np.linspace(0,1,len(v)))
    _,lab=cv2.distanceTransformWithLabels((1-er).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); lut=np.zeros(lab.max()+1,np.float32); lut[lab[er>0]]=q[er>0]; q=lut[lab] # the outline takes the depth of the figure beside it
    q=cv2.morphologyEx(q,cv2.MORPH_CLOSE,el(7)); q=cv2.morphologyEx(q,cv2.MORPH_OPEN,el(5)); q=g(q,3) # narrow pits (neck, gaps in the hair) and thin spikes go
    if i=='spam': q=g(q,11)
    if i not in NOF:
        rr=np.hypot((xx-fx)/1.0,(yy-fy)/1.12)/fr; ref=float(np.median(q[(rr<.8)&(k>0)])); ref=min(max(ref,.48),.72); hum=i in HUM
        # the head is one round volume: middle of the face nearest, cheeks, brow and chin falling back evenly
        dome=ref+(.16 if hum else .13)*(1-np.clip(rr/1.5,0,1)**2)-.05; nose=.035*np.exp(-((xx-fx)**2+(yy-fy-fr*.12)**2)/(2*(fr*.17)**2)) if hum and i not in('muga','raven','tesla','gomaru') else 0
        w=np.clip((1.65-rr)/.65,0,1); w=w*w*(3-2*w)*(.92 if hum else .8); q=q*(1-w)+(dome+nose)*w
    lo=q.copy(); hi=q.copy(); S=.0085
    for t in range(60):
        E=np.ones((3,3),np.uint8) if t%2 else cv2.getStructuringElement(1,(3,3)); lo=np.minimum(lo,cv2.erode(lo,E)+S); hi=np.maximum(hi,cv2.dilate(hi,E)-S)
    q=g((lo+hi)/2,2.2); q=.12+.76*q
    cv2.imwrite(R+'art/depth/'+i+'.webp',np.vstack([(np.clip(q,0,1)*255).round().astype(np.uint8),A8]),[cv2.IMWRITE_WEBP_QUALITY,88])
