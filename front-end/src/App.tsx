import './App.css'
import teams from './CollegeBasketballTeams.json' // import teams from json file


// WELCOME FUNCTION
function Welcome(){
  return <h1>Welcome to my Jeremy Richards's College Basketball Page!</h1>
}

// TEAM CARD FUNCTION
function Team({school, name, city, state}: {school: string, name: string, city: string, state: string})
{
  return (
    <>
    <h2>{school}</h2>
    <h3>Mascot: {name}</h3>
    <h3>Location: {city}, {state}</h3>
    </>
  );
}

// TEAM LIST FUNCTION
function TeamList() {
  return (
    <>

    {/* just map the teams from the imported json */}
      {teams.teams.map((team) => (
        <Team {...team} />
      ))}
    </>
  );
}


function App() {

  return (
    <>
      <Welcome />
      <TeamList />
      
    </>
  )
}

export default App
