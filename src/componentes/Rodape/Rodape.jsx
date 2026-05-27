import styles from "./Rodape.module.css";

const Rodape = () => {
    return(
        <footer>
            <p>&copy; Miguel Cabral da Silva</p>
            <p className={styles.mensagem}>Vamos recriar o Jurassic Park</p>
        </footer>
    )
}

export default Rodape