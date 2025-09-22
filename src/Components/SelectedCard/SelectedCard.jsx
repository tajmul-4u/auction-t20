import React from 'react';

const SelectedCard = ({player}) => {
    console.log(player)
    return (
        <div className='border-2 border-gray-400 rounded-2xl p-2 flex justify-between items-center mt-5'>
            <div className='flex items-center'>
                <img className='w-[80px] h-[80] rounded-1xl' src={player.player_image} alt="" />
                <div className='ml-2'><h1>{player.player_name}</h1>
                    <p className='text-xs'>{player.player_role}</p>
                </div>
            </div>
            <div>
                <img className='w-[25px] h-[25px]' src="https://i.ibb.co.com/wqbcQT4/delete-Button.png" alt="" />
            </div>

        </div>
    );
};

export default SelectedCard;