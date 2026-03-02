/** @type {Player} */
let player;

/** @type {Wall[]} */
let walls;

/** @type {Grid} */
let grid;

let playerIsMoving = false;


function setup() {
    createCanvas(400, 400);
    createWalls();
    grid = new Grid(50);
    addWallsToGrid();
    player = new Player(0, 0, 30, 30, color(0, 255, 0), 3);
}

function draw() {
    background(255);
    drawWalls();
    player.draw();
    // grid._showGrid();
    if (playerIsMoving) {
       tryMovePlayer();
    }
}
function tryMovePlayer() {
    let newX, newY;
    switch(key) {
        case "w":
        case "W":
            newY = player.getY() - player.getSpeed();
            if (!grid.isOccupied(player.getX(), newY) && !grid.isOccupied(player.getX() + player.getWidth(), newY)) {
                player.moveUp();
            }
            break;
        case "a":
        case "A":
            newX = player.getX() - player.getSpeed();
            
            if (!grid.isOccupied(newX, player.getY()) && !grid.isOccupied(newX, player.getY() + player.getHeight())) {
                player.moveLeft();
            }
            break;
        case "s":
        case "S":
            newY = player.getY() + player.getSpeed() + player.getHeight();
           
            if (!grid.isOccupied(player.getX(), newY) && !grid.isOccupied(player.getX() + player.getWidth(), newY)) {
                player.moveDown();
            }
            break;
        case "d":
        case "D":
        
            newX = player.getX() + player.getSpeed() + player.getWidth();
        
            if (!grid.isOccupied(newX, player.getY()) && !grid.isOccupied(newX, player.getY() + player.getHeight())) {
                player.moveRight();
            }
            break;
    }
}

function mouseClicked() {
    if (!playerIsMoving) {
        playerIsMoving = true;
    } else {
        playerIsMoving = false;
        // reset the player's position
        player.setX(0);
        player.setY(0);
    }
}

/**
 * Create the walls and populate the walls array
 */
function createWalls() {
    walls = [
        new Wall(0, 100, 100, 300),
        new Wall(100, 250, 100, 150),
        new Wall(200, 300, 200, 100),
    ];
}


/**
 * Add the walls to the grid
 */
function addWallsToGrid() {
    for (const wall of walls) {
        grid.addToGrid(wall);
    }
}

/**
 * Draw the walls
 */
function drawWalls() {
    for (const wall of walls) {
        wall.draw();
    }
}