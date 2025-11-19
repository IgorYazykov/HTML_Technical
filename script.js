/** @type {HTMLCanvasElement} */
const canvas = document.getElementById("canvas1");
const ctx = canvas.getContext("2d");

const CANVAS_WIDTH = canvas.width = 200;
const CANVAS_HEIGHT = canvas.height = 160;

let gameFrame = 0;
const speed = 2;

const arrWithImg = [
    {
        src: "img/man.png",
        width: 122,
        height: 153,
        x: 30,
        y: 4,
    },
    {
        src: "img/pngegg(5)smallSpr.png",
        width: 30,
        height: 30,
        x: 43,
        y: 50,
    },
    {
        src: "img/pngegg(4)secSmallSpr.png",
        width: 25,
        height: 25,
        x: 43,
        y: 51,
    },
    {
        src: "img/pngegg(10)newSmallSpr.png",
        width: 50,
        height: 25,
        x: 35,
        y: 40,
    },
];

class dataOfImage {
    constructor (src, width, height, x, y){
        this.image = new Image();
        this.image.src = src;
        this.width = width;
        this.height = height;
        this.x = x;
        this.y = y;
    }
}

class Pump extends dataOfImage {
    constructor(src, src2, width, height, x, y){
        super(src, width, height, x, y);
        this.image2 = new Image();
        this.image2.src = src2;
        this.speed = 3;
        this.pauseFlag = 0;
        this.framePause = 0;
    }

    update(){
        this.x <= -(592) ? (
            this.setPause()
        ) : (this.x -= this.speed, this.pauseFlag = 0);
    };

    setPause(){
        this.pauseFlag == 0 ? (this.framePause = (gameFrame + 600), this.pauseFlag = 1) : (
            gameFrame == this.framePause ? this.x = 0 : this.x = -(592)
        );
    }

    draft(){
        ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
        ctx.drawImage(this.image2, this.x + this.width, this.y, this.width, this.height);
    };
}

const allPump = new Pump(
    "img/newPump.png",
    "img/newBroukPump.png",
    592,
    160,
    0,
    0,
);

class Man extends dataOfImage{
    constructor(src, width, height, x, y){
        super(src, width, height, x, y);
        this.speed = 3;
    }

    draft(){
        ctx.drawImage(this.image, this.x, this.y, this.width, this.height)
    }
}

class Light extends dataOfImage{
    constructor(src, width, height, x, y){
        super(src, width, height, x, y);
        this.pause = 0;
        this.animationEnd = 0;
        this.startFlag = 0;
        this.numberOfFrameAnimation = 0;
    }

    setTime(){
        if (allPump.pauseFlag == 1){
            this.startFlag == 0 ? (
                this.pause = gameFrame + 120,
                this.startFlag = 1,
                this.animationEnd = gameFrame + 600
            ) : (
                this.update()
            );
            
        }
    }

    update(){
        if (this.pause <= gameFrame) {
            if(this.animationEnd == gameFrame){
                this.startFlag = 0;
            } else {
                if(gameFrame % 5 == 0){
                    this.numberOfFrameAnimation == 5 ? (
                        this.numberOfFrameAnimation = 0,
                        this.draft()
                    ) : (
                        this.numberOfFrameAnimation++,
                        this.draft()
                    );
                };
                this.draft();
            };
        };
    };

    draft(){
        ctx.drawImage(this.image, this.numberOfFrameAnimation * this.width, 0, this.width, this.height, this.x, this.y, this.width, this.height);
    }
}

const arrWithImages = [];

arrWithImg.forEach((obj,id)=>{
    if(id === 0){
        arrWithImages.push(new Man(obj.src, obj.width, obj.height, obj.x, obj.y));
    } else {
        arrWithImages.push(new Light(obj.src, obj.width, obj.height, obj.x, obj.y));
    }
});

function animate(){
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    arrWithImages.forEach((elem, id)=>{
        switch(id){
            case(0):
                elem.draft();
            break;
            case(1):
                allPump.update();
                allPump.draft();
                elem.setTime()
            break;
            default:
                elem.setTime();
            break;
        }
    });
    gameFrame++;
    requestAnimationFrame(animate);
};
animate();