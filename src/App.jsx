import Profile from './components/Profile';
import data from './data';
import { useState } from 'react';
 

const App = () => {
  const [people, setPeople] = useState(data);
  return (
    <div className='container'>
      <h3>{people.length} Birthdays Today</h3>
      {people.map((person) => {
        const { id, image, name, age } = person;
        return (
          <Profile key={id} image={image} name={name} age={age} />
        );
      })}
      <button className="btn btn-block" onClick={() => setPeople([])}>Clear All</button>
    </div>
  )
}
export default App;
