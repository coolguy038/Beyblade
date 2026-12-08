function urdeath2() {
    for (let index = 0; index < randint(0, 10); index++) {
        mySprite.startEffect(effects.disintegrate, 500)
        pause(randint(500, 5000))
    }
    sprites.destroy(mySprite, effects.disintegrate, 500)
    pause(1000)
}
function enemydeath2() {
    for (let index = 0; index < randint(0, 10); index++) {
        myEnemy.startEffect(effects.disintegrate, 500)
        pause(randint(500, 5000))
    }
    sprites.destroy(myEnemy, effects.disintegrate, 500)
    pause(1000)
}
let urspeed = 0
let enemyspeed = 0
let myEnemy: Sprite = null
let mySprite: Sprite = null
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
mySprite.x = 100
myEnemy = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . 2 . . . . . . . . . 
    . . . . . 2 2 2 2 . . . . . . . 
    . . . . . 2 5 5 2 2 . . . . . . 
    . . . . . 2 5 f 5 2 . . . . . . 
    . . . . . 2 5 5 5 2 . . . . . . 
    . . . . . . 2 2 2 2 . . . . . . 
    . . . . . . . 2 2 . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Enemy)
controller.moveSprite(mySprite, randint(0, 50), randint(0, 50))
myEnemy.follow(mySprite, randint(0, 50))
let urhealth = randint(0, 500)
let enemyhealth = randint(0, 500)
game.setGameOverEffect(false, effects.none)
game.onUpdateInterval(randint(500, 5000), function () {
    if (urhealth < 50) {
        mySprite.startEffect(effects.rings, 500)
    }
    if (enemyhealth < 50) {
        myEnemy.startEffect(effects.rings, 500)
    }
    console.log("Enemy health: " + enemyhealth)
    console.log("Your health: " + urhealth)
    console.log("Enemy overall speed: " + enemyspeed)
    console.log("Your overall speed: " + urspeed)
})
forever(function () {
    mySprite.setBounceOnWall(true)
    myEnemy.setBounceOnWall(true)
    if (mySprite.overlapsWith(myEnemy)) {
        mySprite.startEffect(effects.fire, 500)
        myEnemy.startEffect(effects.fire, 500)
        mySprite.vx += randint(-100, 100)
        myEnemy.vx += randint(-100, 100)
        mySprite.vy += randint(-100, 100)
        myEnemy.vy += randint(-100, 100)
        pause(500)
        enemyspeed = Math.abs(myEnemy.vx + myEnemy.vy)
        myEnemy.follow(mySprite, enemyspeed)
        urspeed = Math.abs(mySprite.vx + mySprite.vy)
        controller.moveSprite(mySprite, urspeed, urspeed)
        enemyhealth += randint(-10, 0)
        urhealth += randint(-10, 0)
    } else {
        effects.clearParticles(mySprite)
        effects.clearParticles(myEnemy)
    }
    if (enemyhealth <= 0) {
        enemydeath2()
        game.gameOver(true)
    }
    if (urhealth <= 0) {
        urdeath2()
        game.gameOver(false)
    }
})

