function vote(){
    var name = document.getElementById("name").value;
    var age = document.getElementById("age").value;
    if(age>18){
       // alert("eligible to vote");//
       par.innerHTML="you are eligible"
    
    }else{
       // alert("not eligible for vote");//
       par.innerHTML="your not eligible😂"
    }
}