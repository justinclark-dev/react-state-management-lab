import { useState } from 'react';
import './App.css';

// src/App.jsx

const App = () => {

    const [team, setTeam] = useState([]);

    const [money, setMoney] = useState(100);

    const [zombieFighters, setZombieFighters] = useState([
        {
            id: 1,
            name: 'Survivor',
            price: 12,
            strength: 6,
            agility: 4,
            img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png',
        },
        {
            id: 2,
            name: 'Scavenger',
            price: 10,
            strength: 5,
            agility: 5,
            img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png',
        },
        {
            id: 3,
            name: 'Shadow',
            price: 18,
            strength: 7,
            agility: 8,
            img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png',
        },
        {
            id: 4,
            name: 'Tracker',
            price: 14,
            strength: 7,
            agility: 6,
            img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png',
        },
        {
            id: 5,
            name: 'Sharpshooter',
            price: 20,
            strength: 6,
            agility: 8,
            img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png',
        },
        {
            id: 6,
            name: 'Medic',
            price: 15,
            strength: 5,
            agility: 7,
            img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png',
        },
        {
            id: 7,
            name: 'Engineer',
            price: 16,
            strength: 6,
            agility: 5,
            img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png',
        },
        {
            id: 8,
            name: 'Brawler',
            price: 11,
            strength: 8,
            agility: 3,
            img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png',
        },
        {
            id: 9,
            name: 'Infiltrator',
            price: 17,
            strength: 5,
            agility: 9,
            img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png',
        },
        {
            id: 10,
            name: 'Leader',
            price: 22,
            strength: 7,
            agility: 6,
            img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png',
        },
    ]);

    const handleAddFighter = (fighterObj) => {
        const fighterPrice = fighterObj.price;
        const enoughMoney = money - fighterPrice >= 0 ? true : false;
        
        if (enoughMoney) {
            handleMoney(fighterPrice)

            // spread current team array and fighter object into a new array
            const newTeamArray = [...team, fighterObj];
            // call state setter function with this new array
            setTeam(newTeamArray);

            // filter new teammate out of zombieFighters array into a new temp array
            const newFighterArray = zombieFighters.filter(fighter => fighter.id !== fighterObj.id);
            // call state setter function with this new array
            setZombieFighters(newFighterArray);
        } else {
            console.log(`Not enough money`);
        }
    };

    const displayTeam = team.map(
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

    const handleMoney = (fighterPrice) => {
        setMoney(money - fighterPrice);
    };

    return (
        <>
            <h1>Zombi Fighters</h1>
            <h2>Money: {money}</h2>
            <h2>Team Strength: {}</h2>
            <h2>Team Agility: {}</h2>
            <h2>Team:</h2>
            <ul>
                { team.length > 0 ? displayTeam : `Pick some team members` }
            </ul>
            <h2>Zombie Fighters:</h2>
            <ul>
                {zombieFighters.map((fighter, id) => (
                    <li key={id}>
                        <img src={fighter.img} alt={`${fighter.name} image`} />
                        <p><strong>{fighter.name}</strong></p>
                        <p>Price: {fighter.price}</p>
                        <p>Strength: {fighter.strength}</p>
                        <p>Agility: {fighter.agility}</p>
                        <button onClick={() => handleAddFighter(fighter)}>Add</button>
                    </li>
                ))}
            </ul>
        </>
    );
}

export default App;
