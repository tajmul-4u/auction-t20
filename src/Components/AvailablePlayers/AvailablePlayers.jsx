import React, { use } from 'react';

import PlayerCard from '../PlayerCard/PlayerCard';

 

const AvailablePlayers = ({ playerPromise, setAvailableBalance, availableBalance, purchedPlayers, setPurchedPlayers }) => {
    const playersData=use(playerPromise);
    // console.log(playersData)
    return (

        <div className='max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4'>

            {
                playersData.map(player => <PlayerCard purchedPlayers={purchedPlayers} setPurchedPlayers={setPurchedPlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} player={player}></PlayerCard>)
            }
           
        </div>
    );
};

export default AvailablePlayers;