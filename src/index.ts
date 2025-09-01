// We define the empty imports so the auto-complete feature works as expected.
import { GltfContainer, Transform, engine } from '@dcl/sdk/ecs'
import { Quaternion, Vector3 } from '@dcl/sdk/math'

import { HasGameLoaded, IsBallAlive } from './components/definitions'
import { BallTranslatorSystem } from './gameLogic/ballTranslator'
import { CollisionDetection } from './gameLogic/collision'
import { loadAllLevels } from './gameLogic/loadLevels'
import { createArcade } from './gameObjects/arcade'
import { createSound } from './gameObjects/sound'
import { spinSystem } from './utils'
import { Sounds, Games, CABINETS } from './gameLogic/sharedConstants'
import { setupUi } from './ui'

/**
 * The main entry point for the scene.
 * This function is called when the scene is loaded.
 */
export function main() {
  // --- SOUNDS ---
  // Create entities with AudioSource components for the hit and miss sounds.
  // These sounds can be triggered from anywhere in the code.
  createSound(Sounds.S_HIT)
  createSound(Sounds.S_MISS)

  // --- SYSTEMS ---
  // Systems are functions that run on every frame of the game loop.
  // They are used to implement game logic, physics, and other behaviors.
  // See `src/systems.ts` for more details.
  engine.addSystem(spinSystem)
  engine.addSystem(BallTranslatorSystem)
  engine.addSystem(CollisionDetection)

  // --- GLOBAL COMPONENTS ---
  // These components are attached to the root entity of the scene.
  // They act as global state flags that can be accessed from any system.
  // `HasGameLoaded`: A flag to indicate if the game assets and levels are loaded.
  HasGameLoaded.createOrReplace(engine.RootEntity, { loaded: false })
  // `IsBallAlive`: A flag to track if the game ball is currently in play.
  IsBallAlive.createOrReplace(engine.RootEntity, { alive: false })


  // --- CREATE ARCADE CABINETS ---
  // Each call to `createArcade` will spawn a new arcade cabinet in the scene.
  // You can create as many as you like by copying, pasting, and modifying these blocks.
  // The function takes three arguments: position, rotation, and the game type.
  
  // Create a Decentraland-themed arcade cabinet.
  createArcade(
    // 1. Position: A Vector3 defines where the arcade will be in the scene.
    //    - The coordinates are (x, y, z).
    //    - x: position on the east-west axis
    //    - y: position on the up-down axis
    //    - z: position on the north-south axis
    Vector3.create(2, 0.01, 8), 
    // 2. Rotation: A Quaternion defines the arcade's orientation.
    //    - We use `fromEulerDegrees` to specify rotation in degrees around the x, y, and z axes.
    //    - A 'y' rotation of 180 would make it face the opposite direction.
    Quaternion.fromEulerDegrees(0, 0, 0), 
    // 3. Game Type: This selects which arcade game to load.
    //    - The available games are defined in the `Games` enum in `src/gameLogic/sharedConstants.ts`.
    Games.G_DECENTRALAND
  )
  
  // Create an Atari-themed arcade cabinet.
  createArcade(
    Vector3.create(5, 0.01, 8), 
    Quaternion.fromEulerDegrees(0, 0, 0), 
    Games.G_ATARI
  )
  // Create a Bitcoin-themed arcade cabinet.
  createArcade(
    Vector3.create(8, 0.01, 8), 
    Quaternion.fromEulerDegrees(0, 0, 0), 
    Games.G_BITCOIN
  )

  // Create an Ethereum-themed arcade cabinet.
  createArcade(
    Vector3.create(11, 0.01, 8), 
    Quaternion.fromEulerDegrees(0, 0, 0), 
    Games.G_ETHEREUM
  )

  // --- INITIALIZATION ---
  // Load all game levels and set up the user interface.
  loadAllLevels()
  setupUi()


  
}
