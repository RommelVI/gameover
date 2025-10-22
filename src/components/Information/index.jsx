import cls from './Information.module.scss';

export const Information = () => {
    return (
        <section className={cls.GameOver_Information}>
            <div className={cls.GameOver_Information_cubicks_box_1}>
                <div className={cls.GameOver_Information_cubicks_box_1_1}>
                    Стратегии
                </div>
                <div className={cls.GameOver_Information_cubicks_box_1_2}>
                    Гонки
                </div>
                <div className={cls.GameOver_Information_cubicks_box_1_3}>
                    Экшен
                </div>
                <div className={cls.GameOver_Information_cubicks_box_1_4}>
                    РПГ
                </div>
            </div>
            <div className={cls.GameOver_Information_cubicks_box_2}>
                <div className={cls.GameOver_Information_cubicks_box_2_5}>
                    Football
                </div>
                <div className={cls.GameOver_Information_cubicks_box_2_6}>
                    Far Cry
                </div>
            </div>
        </section>
    )
}