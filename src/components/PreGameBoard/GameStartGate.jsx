import { getRoomCode, isHost, myPlayer } from 'playroomkit'
import { useGameEngine } from '../../Context/useGameEngine'
import styles from './GameStartGate.module.css'

function GameStartGate({ children }) {
    const { matchStatus, playerOrder, players, startGame } = useGameEngine()
    const roomCode = getRoomCode()
    const connectedIds = new Set(players.map((player) => player.id))
    const originalPlayersConnected = playerOrder.length === 2 &&
        playerOrder.every((playerId) => connectedIds.has(playerId))
    const currentPlayerIsParticipant = playerOrder.length === 0 ||
        playerOrder.includes(myPlayer().id)

    if (matchStatus === 'active' && originalPlayersConnected && currentPlayerIsParticipant) {
        return children
    }

    let heading = 'Waiting for player two...'
    let message = 'Share the Playroom room code with another player.'

    if (matchStatus === 'initializing') {
        heading = 'Starting game...'
        message = 'Preparing the shared board for both players.'
    } else if (matchStatus === 'active') {
        heading = currentPlayerIsParticipant
            ? 'Opponent disconnected'
            : 'Game already in progress'
        message = currentPlayerIsParticipant
            ? 'Gameplay is paused while the other player reconnects.'
            : 'This match is reserved for its original two players.'
    } else if (players.length === 2 && !isHost()) {
        heading = 'Ready to play'
        message = 'Waiting for the host to start the game.'
    } else if (players.length === 2) {
        heading = 'Both players are ready'
        message = 'Start when you are both ready.'
    }

    return (
        <main className={styles.waitingScreen}>
            <section className={styles.card}>
                <h1>{heading}</h1>
                <p>{message}</p>
                {matchStatus === 'waiting' && roomCode ? (
                    <p className={styles.roomCode}>Room code: {roomCode}</p>
                ) : null}
                <p className={styles.playerCount}>Players connected: {players.length} / 2</p>
                {matchStatus === 'waiting' && players.length === 2 && isHost() ? (
                    <button className={styles.startButton} onClick={startGame}>
                        Start Game
                    </button>
                ) : null}
            </section>
        </main>
    )
}

export default GameStartGate
