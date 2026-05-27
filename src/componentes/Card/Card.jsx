import styles from "./Card.module.css";

const Card = ({titulo, imagem, imagemAlt, mensagem}) => {
    return(
        <div className={styles.card}>
            <h1 className={styles.titulo}>{titulo}</h1>
            <img src={imagem} alt={imagemAlt} className={styles.cardImagem}/>
            <p className={styles.p}>{mensagem}</p>
        </div>
    )
}

export default Card