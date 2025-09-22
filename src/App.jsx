 
import { Suspense, useState } from 'react'
import './App.css'
import AvailablePlayers from './Components/AvailablePlayers/AvailablePlayers'
import SelectedPlayers from './Components/AvailablePlayers/SelectedPlayers/SelectedPlayers'
import Navbar from './Components/Navbar/Navbar'


const fetchPlayers=async ()=>{
  const res= await fetch("/players.json")
  return res.json();
}
const playerPromise = fetchPlayers();
function App() {
  const [availableBalance,setAvailableBalance]=useState(6000000000000)
const [toggle,setToggle]=useState(true)

const [purchedPlayers,setPurchedPlayers]=useState([])
// console.log(purchedPlayers)


  return (
    <>
      <Navbar availableBalance={availableBalance}></Navbar>
      <div className=' max-w-[1200px] mx-auto flex justify-between items-center'>
        <h1 className='font-bold text-2xl'>{toggle === true ? "Available Players" :`Selected Players(${purchedPlayers.length}/6)`}</h1>
        <div className='font-bold'>
          <button onClick={() => setToggle(true)} className={`py-3 px-4 border-1 border-gray-400 rounded-l-2xl border-r-0 ${toggle === true ?"bg-[#E7FE29]":""}`}>Available</button>
          <button onClick={() => setToggle(false)} className={`py-3 px-4 border-1 border-gray-400 rounded-r-2xl border-l-0 ${toggle === false ? "bg-[#E7FE29]" : ""}`}>Selected <span>({purchedPlayers.length})</span></button>
        </div>

      </div>
      {
        toggle === true ? <Suspense fallback={<span className="loading loading-bars loading-xl"></span>}>
          <AvailablePlayers purchedPlayers={purchedPlayers} setPurchedPlayers={setPurchedPlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} playerPromise={playerPromise}></AvailablePlayers>
        </Suspense> : <SelectedPlayers purchedPlayers={purchedPlayers}></SelectedPlayers>
      }
    </>
  )
}

export default App
