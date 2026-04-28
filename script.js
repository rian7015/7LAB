let canvas= document.getElementById("canvas");
ctx = canvas.getContext("2d");

let retangulos = {
    x: 0,
    y: 0,
    largura: 50,
    altura: 50,
    cor: "red",

    desenha: function(){
        ctx.beginPath();

        ctx.fillStyle= this.cor;

        ctx.fillRect(this.x, this.y, this.largura, this.altura);

        ctx.closePath();
    }
}
retangulos.desenha();
function animacao(){
    ctx.clearRect(0,0,400,400)
    retangulos.x = retangulos.x + 1;
    retangulos.desenha();
    requestAnimationFrame(animacao)
}
animacao();
