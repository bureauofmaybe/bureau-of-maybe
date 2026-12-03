var f=document.getElementById('inq');
if(f){f.addEventListener('submit',function(e){e.preventDefault();document.getElementById('done').classList.add('on');f.reset();});}
