import sys; sys.path.insert(0,'/home/claude/tools'); from ciqual import load,num
h,rows=load(); subs=sys.argv[1].split(','); 
for s in subs:
    out=[f"{x[6]} {x[7].strip()}" for x in rows if x[1]==s]; print('##',s,next((x[4] for x in rows if x[1]==s),'')); print('; '.join(sorted(out,key=lambda t:t.split(' ',1)[1])))
