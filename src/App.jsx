import './App.css';
import { Welcome } from './components/Welcome';
import { Describtion } from './components/Describtion';
import { Information } from './components/Information';
import { Advantages } from './components/Advantages';
import YandexMap from './components/YandexMap';

function App() {

  return (
    <>
      <header className='Header'>
        <div className='Header-Left'>
          <a href='' className='Header-Left_main'>Главная</a>
          <a href='' className='Header-Left_main'>Зал славы</a>
          <a href='' className='Header-Left_main'>Тарифы</a>
          <a href='' className='Header-Left_main'>Игры</a>
          <a href='' className='Header-Left_main'>Акции</a>
          <a href='' className='Header-Left_main'>О нас</a>
        </div>
        <div className='Header-Right'>
          <a href='' className='Header-Right_main'>Заброванировать</a>
        </div>
      </header>



      <main>
        <Welcome />
        <Describtion />
        <Advantages />
        <Information />
        <YandexMap />
      </main>


      <footer className='Footer'>
        <div>
          <h3>Тех. поддержка</h3>
          <p><span>Номер: </span> +7 (906) - 448 - 55 - 21</p>
          <p><span>Эл. почта: </span> selim.magomedov1990@gmail.com</p>
          <p><span>Адрес: </span> ул. Центральная 66</p>
        </div>
        <div>
          <h3>Партнеры</h3>
          <p>_____________________</p>
          <p>_____________________</p>
          <p>_____________________</p>
        </div>
        <div>
          <h3>Режим работы</h3>
          <p><span>ПН - ЧТ: 9:00 - 3:00</span></p>
          <p><span>ПТ: 14:00 - 4:00</span></p>
          <p><span>СБ - ВС: Круглосуточно</span></p>
        </div>
        <div>
          <h3>Учредители</h3>
          <p><span>Директор:</span> Магомедов Рамазан Алиевич</p>
          <p><span>Соучредитель:</span> Бажаев Магомед Ибрагимоч</p>
          <p><span>Программист:</span> Вагабов Вагаб Баширович</p>
        </div>
      </footer>
    </>
  )
}

export default App;
