import sys
from pathlib import Path
from PIL import Image, ImageDraw
cells,width,out=Path(sys.argv[1]),sys.argv[2],sys.argv[3]
names=sorted(p.name for p in cells.iterdir() if (p/f"observed-{width}.png").exists())
tw=int(sys.argv[4]) if len(sys.argv)>4 else 400
tiles=[]
for n in names:
    im=Image.open(cells/n/f"observed-{width}.png").convert("RGB")
    h=int(im.height*tw/im.width); im=im.resize((tw,min(h,int(tw*2.2))))
    tiles.append((n,im))
cols=4; rows=(len(tiles)+cols-1)//cols; H=max(t.height for _,t in tiles)+24
sheet=Image.new("RGB",(cols*(tw+10),rows*H),"white"); d=ImageDraw.Draw(sheet)
for i,(n,im) in enumerate(tiles):
    x,y=(i%cols)*(tw+10),(i//cols)*H; d.text((x+4,y+4),n,fill="red"); sheet.paste(im,(x,y+20))
sheet.save(out); print(out,sheet.size)
