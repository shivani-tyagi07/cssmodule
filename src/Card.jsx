import  styles from './Card.module.css'

function Card({title,description, isHighlighted}){
    return(
        <div className={styles.card}>
            <h2 className={styles.cardTitle}>{title}</h2>
            <p 
                className={`${styles.cardDesc} ${isHighlighted ? styles.highlighted : ''}`}>
                {description}
                </p>

                <button className={styles.btn}>Click</button>
        </div>
    );
}
export default Card;