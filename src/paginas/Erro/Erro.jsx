import styles from "./Erro.module.css";

const Erro = () => {
    return(
        <div className={styles.containerErro}>
            <div className={styles.titulo}>
                <img src="erro.png" alt="Símbolo de erro" className={styles.erro}/>
                <h1>Erro 404</h1>
            </div>
            <div className={styles.mensagemErro}>
                <h2>Página não encontrada</h2>
                <div className={styles.paragrafoErro}>
                    <p>Tente outra url</p>
                </div>
            </div>
        </div>
    )
}

export default Erro