# Lists the foods of one or more Ciqual groups with their codes. Usage: python3 -I data/cnames.py <group>[,<group>]
import os,sys; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from ciqual import load,num
h,rows=load(); subs=sys.argv[1].split(','); 
for s in subs:
    out=[f"{x[6]} {x[7].strip()}" for x in rows if x[1]==s]; print('##',s,next((x[4] for x in rows if x[1]==s),'')); print('; '.join(sorted(out,key=lambda t:t.split(' ',1)[1])))
