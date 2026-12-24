# signed distance pictures of the two afterrock marks, stacked: v = d/(|d|+.08), white = far outside
from PIL import Image;import numpy as np,cv2,base64
U='/mnt/user-data/uploads/';W,H=640,336;DX=.96;S=W/DX;out=[]
for f,w in (('f31c2138-image.png',.80),('bcb6a39b-image.png',.68)):
  im=Image.open(U+f).convert('RGBA');bg=Image.new('RGBA',im.size,'white');bg.alpha_composite(im);a=255-np.array(bg.convert('L'))
  ys,xs=np.where(a>127);a=a[ys.min():ys.max()+1,xs.min():xs.max()+1];h0,w0=a.shape;k=4
  tw=int(w*S*k);th=int(tw*h0/w0);a=cv2.resize(a,(tw,th),interpolation=cv2.INTER_AREA)
  c=np.zeros((H*k,W*k),np.uint8);y=(H*k-th)//2;x=(W*k-tw)//2;c[y:y+th,x:x+tw]=a;m=(c>127).astype(np.uint8)
  d=(cv2.distanceTransform(1-m,cv2.DIST_L2,5)-cv2.distanceTransform(m,cv2.DIST_L2,5))/(k*S)
  d=cv2.resize(d.astype(np.float32),(W,H),interpolation=cv2.INTER_AREA);out.append(np.clip((d/(abs(d)+.08)*.5+.5)*255+.5,0,255).astype(np.uint8));print(f,th/tw*w)
i=Image.fromarray(np.vstack(out));i.save('/tmp/l.png',optimize=True);i.save('/tmp/l.webp',quality=90);import os;print(os.path.getsize('/tmp/l.png'),os.path.getsize('/tmp/l.webp'))
