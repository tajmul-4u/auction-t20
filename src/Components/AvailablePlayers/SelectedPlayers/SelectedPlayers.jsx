import React from 'react';
import SelectedCard from '../../SelectedCard/SelectedCard';
 

const SelectedPlayers = ({ purchedPlayers }) => {
    // console.log(purchedPlayers)
    return (
        <div className='max-w-[1200px] mx-auto'>

            {
                purchedPlayers.map(player => <SelectedCard player={player}></SelectedCard>)
            }         
        </div>
    );
};

export default SelectedPlayers;