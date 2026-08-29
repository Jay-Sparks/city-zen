import { useEffect } from "react";
import { getRoomCode } from "playroomkit";
import { useNavigate } from "react-router-dom";
import { GameEngineProvider } from "../../Context/useGameEngine";
import GameBoard from "../../Views/GameBoard/GameBoard";
import GameStartGate from "./GameStartGate";

function PreGameBoard(){
    const navigate = useNavigate()
    const roomCode = getRoomCode()

    useEffect(() => {
        if (!roomCode) {
            navigate(`/lobby${window.location.hash}`, { replace: true })
        }
    }, [navigate, roomCode])

    if (!roomCode) return null

    return (
        <div>
            <GameEngineProvider>
                <GameStartGate>
                    <GameBoard/>
                </GameStartGate>
            </GameEngineProvider>
        </div>
    )
}
export default PreGameBoard
