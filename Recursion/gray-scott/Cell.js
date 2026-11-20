class Cell {
    constructor(x, y, w, a,b) {
        this.x = x;
        this.y = y;
        this.w = w;

        this.stateA = a;
        this.NstateA = a;
        this.stateB = b;
        this.NstateB = b;
    }
    getColor(){
        let r = map(this.stateA,0,1,0,255);
        let b = map(this.stateB,0,1,0,255);
        let c = color(r,100,b);
        return c;
    }
    display() {
        let c = this.getColor();
        noStroke();
        fill(c);
        if (c != color(0, 0, 0))
            rect(this.x, this.y, this.w, this.w);
        this.update();
    }
    update() {
        this.stateA = this.NstateA;
        this.stateB = this.NstateB;
    }
}
