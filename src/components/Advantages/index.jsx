import cls from './Advantages.module.scss';
import competitions from './competitions.svg';
import tournament from './tournament.svg';
import stocks from './stocks.svg';

export const Advantages = () => {
    return (
        <section className={cls.GameOver_Advantages}>
            <div className={cls.GameOver_Advantages_competitions_1}>
                <img src={competitions} alt="" />
                <div>
                    <h5>Зал славы</h5>
                    <p>
                        Здесь собраны ники чемпионов наших турниров, их рекорды и самые памятные матчи. Участвуй в турнирах, побеждай — и пусть твое имя займёт место среди лучших. Готов доказать, что ты достоин звания легенды?
                    </p>
                </div>
            </div>
            <div className={cls.GameOver_Advantages_competitions_2}>
                <img src={tournament} alt="" />
                <div>
                    <h5>Турниры</h5>
                    <p>
                        Турниры — это сердце нашего игрового зала. Регулярные соревнования, жаркие матчи и настоящие эмоции. Сразись с сильнейшими, покажи свой скилл и докажи, что ты — лучший игрок. Побеждай, зарабатывай призы и попадай в наш Зал славы!
                    </p>
                </div>
            </div>
            <div className={cls.GameOver_Advantages_competitions_3}>
                <img src={stocks} alt="" />
                <div>
                    <h5>Акции</h5>
                    <p>
                        Акции — больше игры за меньшие деньги! Следи за нашими специальными предложениями и скидками на игровые сессии, турниры и аренду залов. Участвуй в акциях, получай бонусы и играй ещё дольше. Мы делаем всё, чтобы твой игровой опыт был не только ярким, но и выгодным!
                    </p>
                </div>
            </div>
        </section>
    )
}