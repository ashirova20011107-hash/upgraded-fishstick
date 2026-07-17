let sum1=document.getElementById("sum1")
let sum2=document.getElementById("sum2")
let res=document.getElementById('result')

function plus(){
    res.innerHTML=Number(sum1.value)+Number(sum2.value)
}
function minus(){
    res.innerHTML=Number(sum1.value)-Number(sum2.value)
}
function ymnojenie(){
    res.innerHTML=Number(sum1.value)*Number(sum2.value)
}
function razdelenie(){
    res.innerHTML=Number(sum1.value)/Number(sum2.value)
}