function send(){
let name=document.getElementById('name').value;
let phone=document.getElementById('phone').value;
let game=document.getElementById('game').value;
let type=document.getElementById('type').value;
let account=document.getElementById('account').value;
let payment=document.getElementById('payment').value;
let notes=document.getElementById('notes').value;

let admin="201091569465";

let msg=`طلب جديد:%0A
الاسم:${name}%0A
الهاتف:${phone}%0A
اللعبة:${game}%0A
النوع:${type}%0A
الحساب:${account}%0A
الدفع:${payment}%0A
ملاحظات:${notes}`;

window.open(`https://wa.me/${admin}?text=${msg}`,"_blank");
}
