let agents = []
let springs = [];
let grav;

let lastAgent = null;

function setup() {
    createCanvas(800, 600);

    sliderK = createSlider(0,1,0.5,0.01);
    sliderK.position(0,0);
    sliderK.size(100);
    sliderRL = createSlider(0.01, 100, 10, 1);
    sliderRL.position(0,20);
    sliderRL.size(100);
    sliderM = createSlider(1,10,1,1);
    sliderM.position(0,40);
    sliderM.size(100);
    sliderG = createSlider(0, 2, 0.1, 0.01);
    sliderG.position(0,60);
    sliderG.size(100);

    grav = createVector(0,sliderG.value());
    for(let element of document.getElementsByClassName("p5Canvas")){
        element.addEventListener("contextmenu",(e)=>e.preventDefault());
    }

    for(let x=0;x<height;x+=10){
        let as = [];
        for(let y=0;y<width;y+=10){
            as.push(new Agente(y,x,1));
        }
        agents.push(as);
    }
    agents.at(0).at(0).attached = true;
    agents.at(0).at(-1).attached = true;
    agents.at(-1).at(0).attached = true;
    agents.at(-1).at(-1).attached = true;

    for(let r=0;r<agents.length;r++){
        let row = agents.at(0);

        for (let c = 0; c < row.length; c++) {
            if (r < agents.length - 1) {
                let a1 = agents.at(r).at(c);
                let a2 = agents.at(r + 1).at(c);
                springs.push(new Spring(a1, a2, sliderK.value(), sliderRL.value()));
            }
            if (c < row.length - 1) {
                let a1 = agents.at(r).at(c);
                let a2 = agents.at(r).at(c + 1);
                springs.push(new Spring(a1, a2, sliderK.value(), sliderRL.value()));
            }
        }

    }
}

function draw() {
    background(0);
    grav = createVector(0,sliderG.value());

    for(let s of springs){
        s.k = sliderK.value();
        s.restLen = sliderRL.value();
        s.update();
        s.display();
    }

    for(let l of agents){
        for(let a of l){
            a.mass = sliderM.value();
            a.r = sqrt(a.mass/PI)*4;
            a.addGrav(grav);
            a.applyDrag(0.07);
            a.update();
            // a.display();
        }
    }    
}

// function mousePressed(){
//     if(mouseButton.left){
//         let a1 = new Agente(mouseX,mouseY,5);
//         agents.push(a1);
//         if(agents.length <= 1) return;
//         ss.push(new Spring(lastAgent,a1,0.01,50));
//         lastAgent = a1
//     }
// }