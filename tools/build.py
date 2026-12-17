import glob,os,sys
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
head=open(f'{root}/src/_head.html',encoding='utf8').read()
tail=open(f'{root}/src/_tail.html',encoding='utf8').read()
js=''.join(open(f,encoding='utf8').read() for f in sorted(glob.glob(f'{root}/src/[0-9]*.js')))
out=head+js+tail
open(f'{root}/www/index.html','w',encoding='utf8').write(out)
open('/home/claude/ZmSurvive.html','w',encoding='utf8').write(out)
print('built',len(out))
