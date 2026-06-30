# Run Away!
> A simple game where you avoid your foe!

## Authorship
- Game by Firmy on Github ([link](https://github.com/Firmerest)), 6/28/2026, version 1.0
- NO Artifical Intellligence used, purely human stupidity!

## User Story
- **as a** bored white-collar worker
- **I want** something simple to play
- **so that** I can pass a little time during my shift

> Survive
Just try to avoid the enemy red square!

## About the app
This app was entirely programmed by me with assistance from w3schools' resources and posts by Github user barrycumbie ([link](https://github.com/barrycumbie))

### Wireframe ([link](https://github.com/Firmerest/dev-bravo/wiki/Wireframe))
### Initial Concepts ([link](https://github.com/Firmerest/dev-bravo/issues/1))
### A `tree` of directory structure
```C:.
│   index.html
│   README.md
│   
├───assets
│   ├───css
│   │       styles.css
│   │       
│   └───js
│           main.js
│           
└───pages
        concept.html
        game.html
```

### A list of tools
    - vsCode (liveServer)
    - HTML
    - CSS (Normalize, Bootstrap 5, and Bootstrap Icons)
    - Javascript (JQuery and JQueryUI)
    - Github
### Code I'm Proud Of:
```this.enemyPos = function()
    {
        if(this.x > myGamePiece.x)
            this.speedX -= 0.2
        else if (this.x < myGamePiece.x)
            this.speedX += 0.2

        if(this.y > myGamePiece.y)
            this.speedY -= 0.2
        else if (this.y < myGamePiece.y)
            this.speedY += 0.2

        if (this.speedY > 0.5)
            this.speedY = 0.5;

        if (this.speedY < -0.5)
            this.speedY = -0.5;

        if (this.speedX > 0.5)
            this.speedX = 0.5;

        if (this.speedX < -0.5)
            this.speedX = -0.5;
    }```
It's a lot of code to end up doing something extremely simple but I'm satisfied with this function more than the rest of the project.
