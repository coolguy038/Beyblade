function newenemydeath2 () {
    if (oneortwo == 2) {
        for (let index = 0; index < randint(0, 10); index++) {
            mynewenemy.startEffect(effects.disintegrate, 500)
            pause(randint(500, 5000))
        }
        sprites.destroy(mynewenemy, effects.disintegrate, 500)
        pause(1000)
    }
}
function urdeath2 () {
    for (let index = 0; index < randint(0, 10); index++) {
        mySprite.startEffect(effects.disintegrate, 500)
        pause(randint(500, 5000))
    }
    sprites.destroy(mySprite, effects.disintegrate, 500)
    pause(1000)
}
function enemydeath2 () {
    for (let index = 0; index < randint(0, 10); index++) {
        myEnemy.startEffect(effects.disintegrate, 500)
        pause(randint(500, 5000))
    }
    sprites.destroy(myEnemy, effects.disintegrate, 500)
    pause(1000)
}
let newenemyded = 0
let firstenemyded = 0
let newenemyhealth = 0
let mynewenemy: Sprite = null
let mySprite: Sprite = null
let myEnemy: Sprite = null
let oneortwo = 0
oneortwo = game.askForNumber("Choose, 1 or 2 opponents?")
myEnemy = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . 2 . . . . . . . . . 
    . . . . . 2 2 2 2 . . . . . . . 
    . . . . 2 5 5 2 2 . . . . . . . 
    . . . . 2 5 f 5 2 . . . . . . . 
    . . . . 2 5 5 5 2 . . . . . . . 
    . . . . . 2 2 2 2 . . . . . . . 
    . . . . . . 2 2 . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Enemy)
mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . 8 8 8 8 . . . . . 
    . . . . . . 8 8 8 9 8 8 . . . . 
    . . . . . 8 8 9 9 9 9 8 . . . . 
    . . . . . 8 9 9 f 9 9 8 8 . . . 
    . . . . . 8 9 9 9 f 9 9 8 . . . 
    . . . . . 8 8 9 9 9 9 9 8 . . . 
    . . . . . . 8 8 8 8 8 8 8 . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Player)
if (oneortwo == 2) {
    mynewenemy = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . 8 8 8 . . . . . . . 
        . . . . . 8 8 a 8 8 8 . . . . . 
        . . . . . 8 a a a a 8 . . . . . 
        . . . . . 8 a f a a 8 . . . . . 
        . . . . . 8 a a a 8 8 . . . . . 
        . . . . . 8 8 8 8 8 . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.Enemy)
    newenemyhealth = randint(50, 500)
    mynewenemy.follow(mySprite)
    mynewenemy.setBounceOnWall(true)
}
mySprite.x = 100
mySprite.setBounceOnWall(true)
myEnemy.setBounceOnWall(true)
controller.moveSprite(mySprite, randint(20, 50), randint(20, 50))
myEnemy.follow(mySprite, randint(20, 50))
game.setGameOverEffect(false, effects.none)
let urhealth = randint(50, 500)
let enemyhealth = randint(50, 500)
game.onUpdateInterval(randint(500, 5000), function () {
    if (urhealth < 50) {
        mySprite.startEffect(effects.rings, 500)
    }
    if (enemyhealth < 50 && firstenemyded == 0) {
        myEnemy.startEffect(effects.rings, 500)
    }
    if (oneortwo == 2 && newenemyhealth < 50 && newenemyded == 0) {
        mynewenemy.startEffect(effects.rings, 500)
    }
})
forever(function () {
    if (firstenemyded == 0 && mySprite.overlapsWith(myEnemy)) {
        mySprite.startEffect(effects.fire, 500)
        myEnemy.startEffect(effects.fire, 500)
        mySprite.vx += randint(-50, 50)
        myEnemy.vx += randint(-50, 50)
        mySprite.vy += randint(-50, 50)
        myEnemy.vy += randint(-50, 50)
        myEnemy.follow(mySprite, Math.abs(myEnemy.vx + myEnemy.vy))
        controller.moveSprite(mySprite, Math.abs(mySprite.vx), Math.abs(mySprite.vy))
        enemyhealth += randint(-10, 0)
        urhealth += randint(-10, 0)
    }
    if (oneortwo == 2 && newenemyded == 0 && mySprite.overlapsWith(mynewenemy)) {
        mySprite.startEffect(effects.fire, 500)
        mynewenemy.startEffect(effects.fire, 500)
        mySprite.vx += randint(-50, 50)
        mySprite.vy += randint(-50, 50)
        mynewenemy.vx += randint(-50, 50)
        mynewenemy.vy += randint(-50, 50)
        newenemyhealth += randint(-10, 0)
        controller.moveSprite(mySprite, Math.abs(mySprite.vx), Math.abs(mySprite.vy))
        urhealth += randint(-10, 0)
        mynewenemy.follow(mySprite, Math.abs(mynewenemy.vx + mynewenemy.vy))
    }
    if (enemyhealth <= 0 && firstenemyded == 0) {
        firstenemyded = 1
        enemydeath2()
        if (oneortwo != 2 || newenemyded == 1) {
            game.gameOver(true)
        }
    }
    if (oneortwo == 2 && newenemyhealth <= 0 && newenemyded == 0) {
        newenemyded = 1
        newenemydeath2()
        if (firstenemyded == 1) {
            game.gameOver(true)
        }
    }
    if (urhealth <= 0) {
        urdeath2()
        game.gameOver(false)
    }
})
