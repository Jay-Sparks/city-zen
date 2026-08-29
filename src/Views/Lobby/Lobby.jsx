import { Suspense, useEffect } from "react";
import { getRoomCode, insertCoin } from "playroomkit";
import { useNavigate } from "react-router-dom";
import SpinnerLoader from "../../components/SpinnerLoader/SpinnerLoader";

function Lobby(){
    const navigate = useNavigate()

    useEffect(()=>{
        insertCoin({
            maxPlayersPerRoom: 2,
            reconnectGracePeriod: 30,
        }).then(()=>{
            navigate(`/gameboard#r=R${getRoomCode()}`)
        })
    },[navigate])
    return (
        <Suspense fallback={null}>
            <div></div>
        </Suspense>
    )
}



export default Lobby
