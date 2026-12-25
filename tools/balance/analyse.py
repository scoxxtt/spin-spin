import json,sys,collections,math
import numpy as np
R=[]
for f in sys.argv[1:]: R+=json.load(open(f))
R=[r for r in R if r[2]!=r[3]]
names=sorted({x for r in R for b in r[:2] for x in b.split('|')}); ix={n:i for i,n in enumerate(names)}
X=np.zeros((len(R),len(names)+1)); y=np.zeros(len(R))
for k,r in enumerate(R):
    for n in r[0].split('|'): X[k,ix[n]]+=1
    for n in r[1].split('|'): X[k,ix[n]]-=1
    X[k,-1]=1; y[k]=r[2]>r[3]
w=np.zeros(X.shape[1]); lam=3.0
for _ in range(30):
    p=1/(1+np.exp(-X@w)); g=X.T@(y-p)-lam*w; H=(X*(p*(1-p))[:,None]).T@X+lam*np.eye(len(w)); w+=np.linalg.solve(H,g)
se=np.sqrt(np.diag(np.linalg.inv(H))); cnt=np.abs(X).sum(0)
print('rounds',len(R),'side0 win',round(y.mean(),3),'median sec',np.median([r[4]/60 for r in R]))
s=open('/home/claude/spin-spin/index.html',encoding='utf8').read()
grp={}
for g in('CLASSES','WEAPONS','ARMORS'):
    i=s.index('const '+g+' = {'); j=s.index('\n};',i); 
    for n in names:
        if '\n  '+n+':' in s[i:j]: grp[n]=g
for g in('CLASSES','WEAPONS','ARMORS'):
    L=[n for n in names if grp[n]==g]; m=np.mean([w[ix[n]] for n in L]); print(g,' '.join(f"{n}:{100/(1+math.exp(-(w[ix[n]]-m))):.0f}±{25*se[ix[n]]:.0f}" for n in sorted(L,key=lambda n:-w[ix[n]])))
