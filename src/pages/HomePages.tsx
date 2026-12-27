import { mockGames } from '../entities/game/model/mockGames'
import styles from './HomePages.module.css'

const HomePages = () => {
    const currentGame = mockGames.find((game) =>  game.status === 'playing')

    return (
        <main className={styles.home}>
            <h1 className={styles.home__title}>Мой игровой архив</h1>
            <section className={styles.home__current}>
                <h2>Прохожу сейчас</h2>
                {currentGame ? (
                    <article className={styles.home__game}>
                    <div className={styles.home__cover}>
                        <p>Обложка появится позже</p>
                    </div>
                    <div className={styles.home__details}>
                        <h3>{currentGame.title}</h3>
                        <p>Платформа: {currentGame.platform}</p>
                        <label htmlFor="game-progress">Прогресс: {currentGame.progress} %</label>
                        <progress id="game-progress" max={100} value={currentGame.progress} className={styles.home__progress}>{currentGame.progress}%</progress>
                        <p>{currentGame.note}</p>
                    </div>
                </article>
                ): (
                    <p>Сейчас ничего не прохожу</p>
                )}
            </section>
        </main>
        
    )
}

export default HomePages