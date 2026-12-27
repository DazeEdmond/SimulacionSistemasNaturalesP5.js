class Squishy{
    constructor(center,subdivisions,Rsize,RL,k,color){
        this.center = center;
        this.conections = [];
        this.agents = [];

        this.k = k;
        this.RL = RL;

        this.Rsize = Rsize;
        let period = subdivisions/(2*PI);
        let periody = subdivisions/(2*PI);
        // let pointsDistance = 2*Rsize*sin(PI/subdivisions) // Distancia entre puntos

        for(let p=0;p<subdivisions;p++){
            this.agents.push(new Agente(width/2+Rsize*sin((p)/period),height/2+Rsize*cos((p)/periody),1,color));
        }
        for(let p=0;p<subdivisions;p++){
            // a1,a2,k,restLen
            let a1 = this.agents.at(p);
            let a2 = this.agents.at(p-1);
            this.conections.push(new Spring(a1,a2,k*10,this.RL));
            this.conections.push(new Spring(a1,center,k/5,Rsize));
        }

        this.debug = false;
        this.color = color;
    }

    addGrav(g){
        for(let a of this.agents){
            a.addGrav(g);
        }
    }

    addDrag(d){
        for(let a of this.agents){
            a.applyDrag(d);
        }
    }

    display(){
        let grabForce = 2;
        if(this.debug){
            for(let s of this.conections){
                s.update();
                s.display();
            }
            let prom = createVector(0, 0);
            for(let a of this.agents){
                prom.add(a.pos);
                let dist = p5.Vector.sub(a.pos,createVector(mouseX,mouseY)).mag();
                if(dist <=30){
                    a.follow(createVector(mouseX,mouseY),grabForce);
                }
                a.update();
                a.display();
            }
            prom.div(this.agents.length);
            this.center.pos = prom;
            this.center.display();
        }else{
            for(let s of this.conections){
                s.update();
            }

            beginShape(PATH);
            fill(this.color)
            let prom = createVector(0, 0);
            for(let a of this.agents){
                vertex(a.pos.x,a.pos.y);
                prom.add(a.pos);
                let dist = p5.Vector.sub(a.pos,createVector(mouseX,mouseY)).mag();
                if(dist <=30){
                    a.follow(createVector(mouseX,mouseY),grabForce);
                }
                a.update();
            }
            endShape(CLOSE);
            prom.div(this.agents.length);
            this.center.pos = prom;
        }

        //Periodo de 1 tiene 6 puntos antes de generar el circulo completo
        //Ratio 1:6
        //1/x = 6/subdivisiones
        //subdivisions/6 = x

        // // radio del circulo
        // let amplitud = 150;
        // // 
        // let subdivisions = 10
        // let period = (2*PI)/subdivisions;
        // let periody = (2*PI)/subdivisions;

        // // point(width/2+amplitud*sin((this.start)/period),height/2);
        // for(let p=0 ;p<subdivisions;p++){
        //     point(width/2+amplitud*sin((p)/period),height/2+amplitud*cos((p)/periody));
        // }
    }
}