let balance=0;
let transactionlog=[];
function showMessage(msgs)
{
    document.getElementById("msgs").innerText=msgs
}
function updateTransaction(){
    const input=document.getElementById("tamount");
    input.value=transactionlog.join('\n');
}
function deposit(){
    let amt=parseFloat(document.getElementById("amount").value);
    if(isNaN(amt) || amt<=0)
    {
        alert("enter correct amount");
    }
    else{
        balance+=amt;
        showMessage(`your current balance is${balance} `);
        transactionlog.push(`amount deposited ${amt}`);
        transactionlog.push(`current balance:${balance}`);
        updateTransaction();
    }
}
document.getElementById("btn").addEventListener('click',function(){
    deposit()
});



function withdraw(){
    let wi=parseFloat(document.getElementById("amount1").value);
    if(wi>balance)
    {
        alert("insufficient amount");
    }
    else{
        balance-=wi;
        showMessage(`withdrawl successful your current balance is${balance}`);
        transactionlog.push(`amount withdrew ${wi}`);
        transactionlog.push(`current balance:${balance}`);

        updateTransaction();
    }
}
document.getElementById("btn1").addEventListener('click',function(){
    withdraw()
});
// document.getElementById("t-log").querySelector("tamount");


