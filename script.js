let area = document.getElementById("textArea");
let parDom = document.querySelector('.par-dom');
let countDom = document.querySelector('.count');
let warDom = document.querySelector('.war-dom');
area.addEventListener('input',function(){
countDom.textContent = area.value.length+"/200 characters";
if(area.value.length == 200){
warDom.classList.remove('hidden')
}else{
warDom.classList.add('hidden')
}
})