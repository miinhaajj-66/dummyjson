function cart(){
    console.log(localStorage.length);
    
    str = ``
    for(i=0;i<localStorage.length;i++){
        const key = localStorage.key(i)
        console.log(i);
        const value = JSON.parse(localStorage.getItem(key))
        console.log(value);
        str += `
        <div>${value.title}</div>
         <img src="${value.thumbnail}" alt="">
        <div>${value.price}</div>
        <div>${value.category}</div>
        <div>${value.description}</div>
        <button>Remove</button>
        `

        document.getElementById('box').innerHTML=str  
        
        

    }



    
}cart()