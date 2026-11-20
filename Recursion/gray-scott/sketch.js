let GS;
let pause = false;

function setup() {
    createCanvas(800, 600);
    GS = new Automaton(4);
}

function draw() {
    background(0);
    if(!pause){
        GS.next();
    }
    GS.display();
}
