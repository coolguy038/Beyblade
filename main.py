mySprite = sprites.create(img("""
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
        """),
    SpriteKind.player)
mySprite.x = 100
myEnemy = sprites.create(img("""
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
        """),
    SpriteKind.enemy)
controller.move_sprite(mySprite, randint(0, 50), randint(0, 50))
myEnemy.follow(mySprite, randint(0, 50))
urhealth = randint(0, 500)
enemyhealth = randint(0, 500)

def onenemydeath():
    myEnemy.start_effect(effects.rings, 500)

def onmydeath():
    mySprite.start_effect(effects.rings, 500)

def on_update_interval():
    if urhealth < 50:
        onmydeath()
    if enemyhealth < 50:
        onenemydeath()
game.on_update_interval(randint(500, 5000), on_update_interval)

def on_forever():
    global enemyhealth, urhealth
    mySprite.set_bounce_on_wall(True)
    myEnemy.set_bounce_on_wall(True)
    if mySprite.overlaps_with(myEnemy):
        mySprite.start_effect(effects.fire, 500)
        myEnemy.start_effect(effects.fire, 500)
        mySprite.vx += randint(-50, 50)
        myEnemy.vx += randint(-50, 50)
        mySprite.vy += randint(-50, 50)
        myEnemy.vy += randint(-50, 50)
        myEnemy.follow(mySprite, abs(myEnemy.vx + myEnemy.vy))
        controller.move_sprite(mySprite, abs(mySprite.vx), abs(mySprite.vy))
        enemyhealth += randint(-10, 0)
        urhealth += randint(-10, 0)
    else:
        effects.clear_particles(mySprite)
        effects.clear_particles(myEnemy)
    if enemyhealth <= 0:
        sprites.destroy(myEnemy, effects.disintegrate, 500)
        pause(1000)
        game.game_over(True)
    if urhealth <= 0:
        sprites.destroy(mySprite, effects.disintegrate, 500)
        pause(1000)
        game.game_over(False)
    mySprite.say_text(urhealth)
    myEnemy.say_text(enemyhealth)
forever(on_forever)
