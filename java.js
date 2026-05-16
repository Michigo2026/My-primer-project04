const caja01  = document.querySelector("#caja01");
const caja02  = document.querySelector("#caja02");
const result  = document.querySelector("#result");
const btnSum  = document.querySelector("#sum");
const btnLimp = document.querySelector("#limp");

btnSum.addEventListener('click', (e) => {
    e.preventDefault();

    let A = parseInt(caja01.value);
    let B = parseInt(caja02.value);

    result.value = A + B;
    
});

btnLimp.addEventListener('click', (e) => {
    e.preventDefault();
    
    caja01.value = "";
    caja02.value = "";
    result.value = "";
    
});
