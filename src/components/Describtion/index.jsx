import cls from './Describtion.module.scss';
import describtionImage from '../../assets/describtionImage.gif';

export const Describtion = () => {
    return(
        <section className={cls.GameOver_Desctibtion}>
          <div className={cls.GameOver_Desctibtion_intro}>
            <h2>Добро пожаловать в PlayStation Club <span>GAME OVER</span></h2>
            <p>Окунись в захватывающий мир любимых игр! Собери команду друзей и единомышленников, чтобы провести незабываемое время за лучшими эксклюзивами PlayStation. У нас ты сможешь погрузиться в игры на PlayStation 5, наслаждаясь потрясающей графикой, мгновенными загрузками и инновационными функциями контроллера DualSense.</p>
            <p>Мы предлагаем уютную игровую зону, современное оборудование и атмосферу настоящей дружбы, где каждый геймер чувствует себя как дома. Испытай новейшие хиты, соревнуйся с друзьями или просто расслабься в компании единомышленников — здесь каждый найдет что-то для себя!</p>
          </div>
          <img src={describtionImage} alt="" />
        </section>
    )
}