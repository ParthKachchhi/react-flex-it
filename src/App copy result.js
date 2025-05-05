import Result from './compornets/result';
import './App.css';

function App() {
  return (
    <div className="App">
      <table border={1} align='center' cellPadding={2} bgcolor='#ffffff'>
        <tr >
          <th>Name</th>
          <th>Gujarati</th>
          <th>Hindi</th>
          <th>English</th>
          <th>Maths</th>
          <th>Science</th>
          <th>Total</th>  
          <th>Percentage</th>
          <th>Max</th>
          <th>Min</th>
          <th>Grade</th>
          <th>Pass/Fail</th>
        </tr>
      <Result name='modi sarakar' gujarati='98' hindi='98' english='99' maths='99' science='99' />
      <Result name='Amit Shah' gujarati='76' hindi='93' english='88' maths='56' science='89' />
      <Result name='bhupendr patel' gujarati='96' hindi='9' english='77' maths='99' science='99' />
      <Result name='Yogiji' gujarati='55' hindi='90' english='85' maths='70' science='75' />
      <Result name='Rahul Gandhi' gujarati='33' hindi='45' english='92' maths='22' science='60' />
      <Result name='Lalu prasad yadav' gujarati='15' hindi='35' english='46' maths='3' science='33' />
      </table>
    </div>
  );
}

export default App;
 