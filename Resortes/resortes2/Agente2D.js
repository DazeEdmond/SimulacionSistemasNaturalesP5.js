const BorderBehaviour = {
    BORDERS : "BORDERS",
    WRAP : "WRAP",
    NONE : "NONE"
}

class Agente{
    constructor(x,y,mass,C=color(random(255),random(255),random(255)),attached=false){
        this.pos = createVector(x,y);
        // this.vel = p5.Vector.random2D();
        this.vel = createVector(0,0);
        this.acc = createVector(0,0);
        this.mass = mass;
        this.color = C;
        this.r = sqrt(mass/PI)*10;
        this.damp = 0.4;
        this.attached = attached
        this.borderBehaviour = BorderBehaviour.BORDERS;
        this.borderDamp = 0.8;
    }
    update(){
        if(this.attached) return;

        this.vel.add(this.acc);
        this.vel.limit(100);
        this.pos.add(this.vel);
        this.acc.mult(0);
        
        this.borders();
    }
    addAngularForce(f){
        this.angAcc += f
    }
    addForce(f){
        let force = p5.Vector.div(f,this.mass);
        this.acc.add(force);
    }
    addGrav(g){
        this.acc.add(g);
    }
    applyFriction(m){
        let fric = this.vel.copy();
        fric.normalize();
        fric.mult(-m);
        this.addForce(fric);
    }
    applyDrag(m){
        let drag = this.vel.copy();
        drag.normalize();
        drag.mult(-m*this.vel.mag()**2);
        this.addForce(drag);
    }
    follow(vec,f){
        let v = p5.Vector.sub(vec,this.pos);
        v.setMag(f);
        this.addForce(v);
    }
    borders(){
        switch (this.borderBehaviour) {
            case BorderBehaviour.BORDERS:
                if (this.pos.x < this.r || this.pos.x > width - this.r)
                    this.vel.x *= -this.borderDamp;
                if (this.pos.y < this.r || this.pos.y > height - this.r)
                    this.vel.y *= -this.borderDamp;
                this.pos.x = constrain(this.pos.x, this.r, width - this.r);
                this.pos.y = constrain(this.pos.y, this.r, height - this.r);
                break;
            case BorderBehaviour.WRAP:
                if (this.pos.x > width + this.r) this.pos.x = -this.r;
                if (this.pos.x < -this.r) this.pos.x = width + this.r;
                if (this.pos.y > height + this.r) this.pos.y = -this.r;
                if (this.pos.y < -this.r) this.pos.y = height + this.r;
                break;
            case BorderBehaviour.NONE:
                break;
        }
    }
    display(){
        fill(this.color);
        push();
        translate(this.pos.x, this.pos.y);
        noStroke();

        circle(0,0,this.r);

        pop();
    }
}