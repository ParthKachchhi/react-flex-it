import Api from './compornets/rickandmortyapi';
import './App.css';

function App() {
  return (
    <div className="App">
      <div className="api bg-dark-brown">
        <div className="w-1140">
          <div className="flex">
            <Api image="https://rickandmortyapi.com/api/character/avatar/239.jpeg" name='Jim' livestatus='alive' status='Alive - Human' lastlocation='Earth (Replacement Dimension)' firstlocation='Get Schwifty' />
            <Api image="https://rickandmortyapi.com/api/character/avatar/344.jpeg" name='Tammy Guetermann' livestatus='dead' status='Dead - Human' lastlocation='NX-5 Planet Remover' firstlocation='Ricksy Business' />
            <Api image="https://rickandmortyapi.com/api/character/avatar/71.jpeg" name='Conroy' livestatus='dead' status='Dead - Robot' lastlocation='Earth (C-137)' firstlocation='The Rickshank Rickdemption' />
            <Api image="https://rickandmortyapi.com/api/character/avatar/95.jpeg" name='Dipper and Mabel Mortys' livestatus='unknown' status='unknown - Human' lastlocation='Citadel of Ricks' firstlocation='The Rickshank Rickdemption' />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
