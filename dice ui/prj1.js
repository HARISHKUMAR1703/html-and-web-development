
function roll(){
    const num=document.getElementById("n").value;
    const res=document.getElementById("res");
    const di=document.getElementById("rim");
    const val=[];
    const dimg=[];
    for(let i=0;i<num;i++){
        const value=Math.floor(Math.random()*6)+1;
        val.push(value);
        dimg.push(`<img src="dice_img/${value}.png">`);
    }
    res.textContent = `result:${val.join(',')}`;
    di.innerHTML = dimg.join(' ');
    };

    
