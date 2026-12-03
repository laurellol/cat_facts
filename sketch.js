let url = "https://catfact.ninja/fact";

let data;

let paw;

async function setup() {
    createCanvas(800, 600);

    data = await loadJSON(url);
    print(data);
    
    paw = {
        image: await loadImage("/assets/paw.png"),
        x: 150,
        y: 150,
        width: 180,
        height: 180,
        xSpeed: 3,
        ySpeed: 3
    }

 paw2 = {
        image: await loadImage("/assets/paw.png"),
        x: 100,
        y: 100,
        width: 380,
        height: 180,
        xSpeed: 5,
        ySpeed: 5
    }
}

function draw() {
    background("pink");


    image(paw.image, paw.x, paw.y, 300, 300);

    paw.x += paw.xSpeed;
    paw.y += paw.ySpeed;

    if (paw.x >= width - paw.width || paw.x <= 0) {
        paw.xSpeed = -paw.xSpeed;
    }

    if (paw.y >= height - paw.height || paw.y <= 0) {
        paw.ySpeed = -paw.ySpeed;
    }

    //second cat

    image(paw2.image, paw2.x, paw2.y, 300, 300);

    paw2.x += paw2.xSpeed;
    paw2.y += paw2.ySpeed;

    if (paw2.x >= width - paw2.width || paw2.x <= 0) {
        paw2.xSpeed = -paw2.xSpeed;
    }

    if (paw2.y >= height - paw2.height || paw2.y <= 0) {
        paw2.ySpeed = -paw2.ySpeed;
    }

    rectMode(CENTER);
    textAlign(CENTER, CENTER);
    textSize(30);
    text(data.fact, width / 2, height / 2, width * 0.8);
    //text("fact: " + data, 100, 300);

    async function mousePressed() {
        data = await loadJSON(url);
    }
}
