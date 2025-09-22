import React, { useState } from 'react';
import userImg from '../../assets/user-icon.png'
import flagImg from '../../assets/flag.png'

const PlayerCard = ({ player, setAvailableBalance, availableBalance, purchedPlayers, setPurchedPlayers }) => {
    const handleSelected = (playerData) => {
        const playerPrice = parseInt(playerData.player_prize.split("$").join("").split(",").join(""))

        if(availableBalance<playerPrice){
            alert('Not enough Amount')
            return;
        }
        setisSelected(true)
        setAvailableBalance(availableBalance-playerPrice)
        setPurchedPlayers([...purchedPlayers,playerData])
    }
    const [isSelected,setisSelected]=useState(false);
    return (
        <div className="card bg-base-100 shadow-sm p-4">
            <figure>
                <img
                    className='w-full h-[300px] object-cover'
                    src={player.player_image}
                    alt="Shoes" />
            </figure>
            <div className="mt-4">
                <div className='flex'>
                    <img className='w-5 h-5' src={userImg} alt="" />
                    <h2 className="card-title ml-2">{player.player_name}</h2>
                </div>

                <div className='flex justify-between border-b-2 border-gray-300 pb-2'>
                    <div className='flex items-center'>
                        <img className='w-[20px] h-[20px]' src={flagImg} alt="" />
                        <span className='ml-2'>{player.player_country}</span>
                    </div>
                    <button className='btn'>{player.player_role}</button>
                </div>
                <div className='flex justify-between font-bold'>
                    <span>Rating</span>
                    <span> {player.player_rating} </span>
                </div>
                <div className='flex justify-between mt-4'>
                    <span className='font-semibold'> {player.player_batting_style} </span>
                    <span> {player.player_bowling_style} </span>
                </div>
                <div className='card-actions mt-4 justify-between items-center'>
                    <p className='font-bold'>Price:{player.player_prize}</p>
                    <button disabled={isSelected} onClick={()=>{
                        handleSelected(player)
                    }} className="btn">{isSelected===true? "Selected":"Choose Player"}</button>
                </div>
            </div>
        </div>
    );
};

export default PlayerCard;