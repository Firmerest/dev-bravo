// Shorthand for $(document).ready()
$(() => {
    console.log('Document is ready')
    $('#player').draggable({
        containment: 'parent'
    });

    $('#winGame').droppable({
        drop: function(){
            $(this).addClass('ui-state-highlight').find('p').html('Dropped!');
        },
    });
    myGameArea.start();
});


// These buttons actually do the exact same thing, can lead to issues. Should work on that for the next go around, if there is one.
$( "#startBtn" ).on( "click", function() {
    console.log('start button onclick event triggered')
    initialize();
});

$( "#resetBtn" ).on( "click", function() {
    console.log('reset button onclick event triggered')
    initialize();
});

function initialize()
{
    console.log('initialize function called')
    
    startGame()
    
}

// The following functions are all made available by W3Schools' page on Game Controllers

var myGamePiece;
var score;

function startGame() {
    myGamePiece = new component(30, 30, 'green', 10, 120);
    enemyPiece = new component(30, 30, 'red', 230, 120);
    myGameArea.start();
}

var myGameArea = {
    
    canvas : document.createElement('canvas'),
    start : function() {
        score = 0; // This resets the score at the start of each game, gonna update it in the updateGameArea function
        this.canvas.width = 480;
        this.canvas.height = 270;
        this.context = this.canvas.getContext('2d');
        var controls = document.getElementById('controls'); // This variable declaration is what I am using to serve as a reference node to insert the canvas for the gameplay onto
        document.body.insertBefore(this.canvas, controls);
        this.interval = setInterval(updateGameArea, 20);
        
    },
    clear : function() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
}

function component(width, height, color, x, y) {
    this.width = width;
    this.height = height;
    this.speedX = 0;
    this.speedY = 0;
    this.x = x;
    this.y = y;    
    this.update = function() {
        ctx = myGameArea.context;
        ctx.fillStyle = color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
    this.newPos = function() {
        this.x += this.speedX;
        this.y += this.speedY;
        // While the rest of this is practically drag-and-dropped from W3S, I used the following section as a limiter without referring to their guide existing on how to constrain movements to a canvas.
        // Very simple, but gotta be proud of the little things
        if(this.x > 450)
        {
            this.speedX=0;
            this.x = 450
        }
        else if(this.x < 0)     
        {
            this.speedX=0
            this.x=0
        }
        else if(this.y > 240)
        {
            this.speedY=0;
            this.y = 240
        }
        else if(this.y < 0)     
        {
            this.speedY=0
            this.y=0
        }
    }
    
    // I dont wanna bother with class inheritance and differentiating between the player and enemy right now so I'm creating a function for the entire base class
    this.enemyPos = function()
    {

        // This basically just gives the enemy piece homing behavior
        if(this.x > myGamePiece.x)
            this.speedX -= 0.2
        else if (this.x < myGamePiece.x)
            this.speedX += 0.2

        if(this.y > myGamePiece.y)
            this.speedY -= 0.2
        else if (this.y < myGamePiece.y)
            this.speedY += 0.2

        // and these if statements serve as speed limiters... what's a switch statement anyways????
        if (this.speedY > 0.5)
            this.speedY = 0.5;

        if (this.speedY < -0.5)
            this.speedY = -0.5;

        if (this.speedX > 0.5)
            this.speedX = 0.5;

        if (this.speedX < -0.5)
            this.speedX = -0.5;
    }
}

function updateGameArea() {
    
    score += 1;
    document.getElementById('currentScore').innerHTML = 'Current Score: ' + score;
    myGameArea.clear();
    myGamePiece.newPos();    
    myGamePiece.update();
    enemyPiece.enemyPos();
    enemyPiece.newPos();
    enemyPiece.update();
}

function moveup() {
    myGamePiece.speedY -= 1; 
}

function movedown() {
    myGamePiece.speedY += 1; 
}

function moveleft() {
    myGamePiece.speedX -= 1; 
}

function moveright() {
    myGamePiece.speedX += 1; 
}

// Im leaving this note at the bottom for good reason, found an exploit an hour before the due date. Hit the reset button a bunch for a hard mode I guess...
// Sorry for the slipshod construction quality doc, I'm more proficient with C++ game dev.