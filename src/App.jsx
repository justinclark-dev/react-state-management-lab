import { useState } from 'react';
import './App.css';

// src/App.jsx

const App = () => {

    const [zombieFighters, setZombieFighters] = useState([
        {
            id: 1,
            name: 'Survivor',
            price: 12,
            strength: 6,
            agility: 4,
            img: '../public/survivor.png',
        },
        {
            id: 2,
            name: 'Scavenger',
            price: 10,
            strength: 5,
            agility: 5,
            img: '../public/scavenger.png',
        },
        {
            id: 3,
            name: 'Shadow',
            price: 18,
            strength: 7,
            agility: 8,
            img: '../public/shadow.png',
        },
        {
            id: 4,
            name: 'Tracker',
            price: 14,
            strength: 7,
            agility: 6,
            img: '../public/tracker.png',
        },
        {
            id: 5,
            name: 'Sharpshooter',
            price: 20,
            strength: 6,
            agility: 8,
            img: '../public/sharpshooter.png',
        },
        {
            id: 6,
            name: 'Medic',
            price: 15,
            strength: 5,
            agility: 7,
            img: '../public/medic.png',
        },
        {
            id: 7,
            name: 'Engineer',
            price: 16,
            strength: 6,
            agility: 5,
            img: '../public/engineer.png',
        },
        {
            id: 8,
            name: 'Brawler',
            price: 11,
            strength: 8,
            agility: 3,
            img: '../public/brawler.png',
        },
        {
            id: 9,
            name: 'Infiltrator',
            price: 17,
            strength: 5,
            agility: 9,
            img: '../public/infiltrator.png',
        },
        {
            id: 10,
            name: 'Leader',
            price: 22,
            strength: 7,
            agility: 6,
            img: '../public/leader.png',
        },
    ]);

    const [team, setTeam] = useState([]);

    const [money, setMoney] = useState(100);

    const [overdraftWarning, setOverdraftWarning] = useState('');

    let totalStrength = team.reduce((total, num) => total + num.strength, 0);
    let totalAgility = team.reduce((total, num) => total + num.strength, 0);

    const handleAddFighter = (fighterObj) => {
        const fighterPrice = fighterObj.price;
        const enoughMoney = money - fighterPrice >= 0 ? true : false;
                
        if (enoughMoney) {
            handleMoney(fighterPrice, 'buy')

            totalStrength += fighterObj.strength;
            totalAgility += fighterObj.agility;

            // spread current team array and fighter object into a new array
            const newTeamArray = [...team, fighterObj];
            // call state setter function with this new array
            setTeam(newTeamArray);

            // filter new teammate out of zombieFighters array into a new temp array
            const newFighterArray = zombieFighters.filter(fighter => fighter.id !== fighterObj.id);
            // call state setter function with this new array
            setZombieFighters(newFighterArray);
        } else {
            setOverdraftWarning(`Insufficient Funds!`);
            setTimeout(() => setOverdraftWarning(``), 3000);
        }
    };

    const handleRemoveFighter = (fighterObj) => {
        const fighterPrice = fighterObj.price;
        handleMoney(fighterPrice, 'sell')

        totalStrength -= fighterObj.strength;
        totalAgility -= fighterObj.agility;

        // spread current team array and fighter object into a new array
        const newTeamArray = [...zombieFighters, fighterObj];
        // call state setter function with this new array
        setZombieFighters(newTeamArray);  

        // filter new teammate out of zombieFighters array into a new temp array
        const newFighterArray = team.filter(fighter => fighter.id !== fighterObj.id);
        // call state setter function with this new array
        setTeam(newFighterArray);
    };

    const displayTeam = team.map(
        (fighter, id) => (
            <li key={id}>
                <img src={fighter.img} alt={`${fighter.name} image`} />
                <p><strong>{fighter.name}</strong></p>
                <p>Price: {fighter.price}</p>
                <p>Strength: {fighter.strength}</p>
                <p>Agility: {fighter.agility}</p>
                <button onClick={() => handleRemoveFighter(fighter)}>Remove</button>
            </li>
        )
    );

    const displayFighters = zombieFighters.map(
        (fighter, id) => (
            <li key={id}>
                <img src={fighter.img} alt={`${fighter.name} image`} />
                <p><strong>{fighter.name}</strong></p>
                <p>Price: {fighter.price}</p>
                <p>Strength: {fighter.strength}</p>
                <p>Agility: {fighter.agility}</p>
                <button onClick={() => handleAddFighter(fighter)}>Add</button>
            </li>
        )
    );

    const handleMoney = (fighterPrice, transaction) => {
        if (transaction === 'buy') setMoney(money - fighterPrice);
        if (transaction === 'sell') setMoney(money + fighterPrice);
    };

    return (
        <>
            <h1>Zombie Fighters</h1>
            <h2>Money: ${money}</h2>
            <h2>Team Strength: {totalStrength}</h2>
            <h2>Team Agility: {totalAgility}</h2>
            <h2>Team:</h2>
            <ul>
                { team.length > 0 ? displayTeam : `Pick some team members` }
            </ul>
            <h2>Zombie Fighters: <span id="warning">{overdraftWarning}</span></h2>
            <ul>
                { displayFighters }
            </ul>
        </>
    );
}

export default App;
