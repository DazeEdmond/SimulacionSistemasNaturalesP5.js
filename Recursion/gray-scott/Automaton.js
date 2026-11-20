var convolute = [
    [0.05,0.20,0.05],
    [0.20,-1.0,0.20],
    [0.05,0.20,0.05]
];

class Automaton {
    constructor(w) {
        this.rows = floor(height / w) + 1;
        this.cols = floor(width / w) + 1;
        this.w = w;
        this.cells = [];
    
        this.difusionA = 1;
        this.difusionB = 0.5;
        this.feed = 0.042;
        this.kill = 0.058;
        this.randomInit();
    }
    createRandomCell(x, y) {
        let probB = 0.10;
        if(random(1) < probB){
            return new Cell(x, y, this.w, 0,1);
        }
        return new Cell(x, y, this.w, 1,0);
    }
    randomInit() {
        this.cells = [];
        for (let r = 0; r < this.rows; r++) {
            let row = [];
            for (let c = 0; c < this.cols; c++) {
                row.push(this.createRandomCell(c * this.w, r * this.w));
            }
            this.cells.push(row);
        }
    }
    next() {
        for(let r=0;r<this.rows;r++){
            for(let c=0;c<this.cols;c++){
                let cell = this.cells[r][c];

                cell.NstateA = cell.stateA;
                cell.NstateA += this.difusionA * this.diffuse(r,c,true);
                cell.NstateA -= cell.stateA*cell.stateB**2;
                cell.NstateA += this.feed * (1-cell.stateA);
                
                cell.NstateB = cell.stateB;
                cell.NstateB += this.difusionB*this.diffuse(r,c,false);
                cell.NstateB += cell.stateA*cell.stateB**2;
                cell.NstateB -= (this.feed + this.kill) * cell.stateB;
                // console.log(cell.NstateA,"  ",cell.NstateB);
            }
        }
    }

    diffuse(r,c,isA){
        let result = 0;
        for(let i=-1;i<2;i++){
            for(let j=-1;j<2;j++){
                let cell = this.cells.at((r+i+this.rows)%this.rows).at((c+j+this.cols)%this.cols);
                result += isA?cell.stateA:cell.stateB + convolute[i+1][j+1];
            }
        }
        
        return result;
    }

    display() {
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                this.cells.at(r).at(c).display();
            }
        }
    }
}