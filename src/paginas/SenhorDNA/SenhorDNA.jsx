import Card from "../../componentes/Card/Card";
import styles from "./SenhorDNA.module.css";

const SenhorDNA = () => {

    let nome;
    do{ 
        nome = prompt("Digite seu nome:");
        if (nome === null || nome.length < 3)
            alert("Nome inválido. Tente novamente!")
    } while (nome === null || nome.trim().length < 3)


    return(
        <section> 
            <div className={styles.bemVindo}>
                <img src="dna.png" alt="Senhor DNA" className={styles.dna}/>
                <h3 className={styles.h3}>Olá, {nome}! Eu sou o senhor <strong className={styles.strongA}>D</strong><strong className={styles.strongB}>N</strong><strong className={styles.strongC}>A</strong>!</h3>
            </div>
            <div className={styles.container}>
                <Card
                    titulo="Contra atacando o T-Rex"
                    imagem="bowman.jpg"
                    mensagem="Darius Bowman, um garoto de 14 anos, vence uma competição de jogo de dinossauros em realidade aumentada. Ele descobre que a única maneira de escapar do T-Rex era ativando um apito feito com o crânio de um raptor."
                />
                <Card
                    titulo="Sobre o DNA..."
                    imagem="dna-verdadeiro.jpg"
                    mensagem="O DNA (Ácido Desoxirribonucleico) é a molécula que armazena todas as instruções genéticas de um organismo. Ele funciona como um manual de instruções biológico, orientando o desenvolvimento, funcionamento e a reprodução de todos os seres vivos. Ele é formado por blocos de construção chamados nucleotídeos, que possuem quatro bases nitrogenadas: Adenina, Timina, Citosina e Guanina."
                />
                <Card
                    titulo="Dá para recriar os dinos?"
                    imagem="lab.webp"
                    mensagem="Trazer um Tyrannosaurus rex ou um Velociraptor à vida como em Jurassic Park é cientificamente impossível. O DNA se degrada com o tempo e não sobreviveu aos mais de 66 milhões de anos desde a extinção. No entanto, a engenharia genética permite recriar espécies pré-históricas recentes, como o mamute, ou até gerar dinossauros através da manipulação genética de aves."
                />
            </div>

        </section>
    )
}

export default SenhorDNA