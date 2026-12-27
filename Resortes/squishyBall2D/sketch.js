let S;
let grav;
let drag;
function setup() {
    createCanvas(800, 600);
    grav = createVector(0,0.09);
    drag = 0.03;
    let center = new Agente(width/2,height/2,1,color(255,0,255))
    // (center,subdivisions,Rsize,RL,k,color)
    S = new Squishy(center,80,150,0.2,0.08,color(255,0,0));
}

function draw() {
    background(10,10,10,90);
    S.addGrav(grav);
    S.addDrag(drag);
    S.display();
}
