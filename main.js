const SW = 800
const SH = 800
const display = document.getElementById("display")
display.width = SW
display.height = SH
const ctx = display.getContext('2d')
const frameRate = 60

// class Triangle {
//     constructor(v1, v2, v3) {
//         this.v1 = v1;
//         this.v2 = v2;
//         this.v3 = v3;
//     }
// }

class Vertex {
    constructor(x, y, z) {
        this.x = x;
        this.y = y;
        this.z = z;
    }

    transform() {
        return {
            x: (this.x + 1) / 2 * SW,
            y: (1 - this.y) / 2 * SH
        };
    }

    modulate() {
        return {
            nx: this.x / this.z,
            ny: this.y / this.z
        };
    }

    toScreen(){
        let nx = this.x / this.z
        let ny = this.y / this.z
        return {
            x: (nx + 1) / 2 * SW,
            y: (ny + 1) / 2 * SH,
        }
    }
}

class Camera {
    constructor(x, y, z, focal) {
        this.x = x;
        this.y = y;
        this.z = z;
        this.focal = focal;
    }

    getViewMatrix() {}
    getProjectionMatrix() {}
}

vertices = [];

// Cube vertices (36 entries — 6 faces * 2 triangles * 3 vertices)
// Front face
vertices.push(new Vertex(-0.5, -0.5,  1));
vertices.push(new Vertex( 0.5, -0.5,  1));
vertices.push(new Vertex( 0.5,  0.5,  1));
vertices.push(new Vertex(-0.5, -0.5,  1));
vertices.push(new Vertex( 0.5,  0.5,  1));
vertices.push(new Vertex(-0.5,  0.5,  1));

// Back face
vertices.push(new Vertex(-0.5, -0.5, 0));
vertices.push(new Vertex(-0.5,  0.5, 0));
vertices.push(new Vertex( 0.5,  0.5, 0));
vertices.push(new Vertex(-0.5, -0.5, 0));
vertices.push(new Vertex( 0.5,  0.5, 0));
vertices.push(new Vertex( 0.5, -0.5, 0));

// Left face
vertices.push(new Vertex(-0.5, -0.5, 0));
vertices.push(new Vertex(-0.5, -0.5,  1));
vertices.push(new Vertex(-0.5,  0.5,  1));
vertices.push(new Vertex(-0.5, -0.5, 0));
vertices.push(new Vertex(-0.5,  0.5,  1));
vertices.push(new Vertex(-0.5,  0.5, 0));

// Right face
vertices.push(new Vertex( 0.5, -0.5, 0));
vertices.push(new Vertex( 0.5,  0.5, 0));
vertices.push(new Vertex( 0.5,  0.5,  1));
vertices.push(new Vertex( 0.5, -0.5, 0));
vertices.push(new Vertex( 0.5,  0.5,  1));
vertices.push(new Vertex( 0.5, -0.5,  1));

// Top face
vertices.push(new Vertex(-0.5,  0.5, 0));
vertices.push(new Vertex(-0.5,  0.5,  1));
vertices.push(new Vertex( 0.5,  0.5,  1));
vertices.push(new Vertex(-0.5,  0.5, 0));
vertices.push(new Vertex( 0.5,  0.5,  1));
vertices.push(new Vertex( 0.5,  0.5, 0));

// Bottom face
vertices.push(new Vertex(-0.5, -0.5, 0));
vertices.push(new Vertex( 0.5, -0.5, 0));
vertices.push(new Vertex( 0.5, -0.5,  1));
vertices.push(new Vertex(-0.5, -0.5, 0));
vertices.push(new Vertex( 0.5, -0.5,  1));
vertices.push(new Vertex(-0.5, -0.5,  1));

function renderDot(v){
    let nc = v.toScreen()
    ctx.beginPath()
    ctx.fillStyle = "black"
    ctx.arc(nc.x, nc.y, 10 / Math.abs(v.z), 0, 2 * Math.PI)
    ctx.fill()
    
}


function gameLoop(){
    ctx.clearRect(0, 0, SW, SH);

    for (const v of vertices) {
        v.z += 0.01
        renderDot(v);
    }
}

let TickRateID = setInterval(() => {
    gameLoop()
}, 1000/frameRate)


function drawTriangles(vertices) {
    for (let i = 0; i < vertices.length; i += 3) {
        
    }
}