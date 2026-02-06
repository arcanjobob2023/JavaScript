
document.querySelector('#btn-verde')?.addEventListener('click', () => {
    console.log('clicou no verde');
    document.body.style.background= "green";
});

document.querySelector('#btn-vermelho')?.addEventListener('click', () => {
    console.log('clicou no Vermelho');
    document.body.style.background = "red";
});

document.querySelector('#btn-Amarelo')?.addEventListener('click', () => {
    console.log('clicou no amarelo');
    document.body.style.background = "yellow";
});

document.querySelector('#btn-mensagem')?.addEventListener('click', () => {
    alert('Deu certo Doido!');
    document.body.style.background = "linear-gradient(to right, red, yellow, green)";
    
});

document.querySelector('#btn-resset')?.addEventListener('click', () => {
    alert('Bob!');
    document.body.style.backgroundImage = "url('bob.jpg')";
});