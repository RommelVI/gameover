import cls from './Welcome.module.scss';
// import welcomeImage from '../../assets/welcomeImage.gif';

export const Welcome = () => {
    return(
        <section className={cls.GameOver_Welcome}>
          <div className='GameOver-Welcome_desribtion'>
          </div>
          {/* <img src={welcomeImage} alt="" /> */}
        </section>
    )
}