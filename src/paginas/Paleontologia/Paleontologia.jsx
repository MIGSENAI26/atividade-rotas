import styles from "./Paleontologia.module.css";

const Paleontologia = () => {
    return(
        <section className={styles.container}>
            <h2 className={styles.titulo}>A ciência dos dinos</h2>

            <p>
                A paleontologia é a ciência que estuda os fósseis — restos, vestígios ou impressões de organismos que viveram no passado geológico da Terra. Ela busca compreender a evolução da vida, o clima e os ecossistemas antigos.
            </p>

            <p className={styles.ultimoParagrafo}>
                O trabalho de peleontólogo é focado na análise desses fósseis, que incluem não só ossos de dinossauros, mineralizados, mas também pegadas, dentes, conchas, ovos, fezes fossilizadas e até restos vegetais. 
            </p>

            <div className={styles.divImagem}>
                <img src="raptor.webp" alt="Fóssil de Velociraptor" className={styles.imagem}/>
                <img src="dente-mosassauro.jpg" alt="Dente de Mosassauro" className={styles.imagem}/>
            </div>

            <h2 className={styles.titulo}>As Eras Geológicas</h2>

            <p className={styles.ultimoParagrafo}>
                As eras geológicas são subdivisões do tempo geológico que organizam a história da Terra, com mais de 4,5 bilhões de anos, desde a formação da crosta até o surgimento da humanidade.
            </p>

            <div className={styles.divImagem}>
                <img src="eras-geologicas.png" alt="Divisão das Eras Geológicas" className={styles.imagemdois}/>
            </div>

            <h2 className={styles.titulo}>Espécies notáveis</h2>

{/*  */}
            <h3>Tiranossauro-Rex</h3>
            <p className={styles.comentario}>Rei lagarto tirano</p>
            <div className={styles.divImagem}>
                <img src="t-rex.jpg" alt="T-Rex" className={styles.imagem}/>
                <p className={styles.textoImagem}>
                    O Tyrannosaurus rex foi um dos maiores predadores terrestres que já existiu. Viveu na América do Norte no final do período Cretáceo, há cerca de 66 a 68 milhões de anos. Pesava entre 6 e 10 toneladas e podia medir até 13 metros de comprimento e 4 metros de altura no quadril.
                </p>
            </div>
{/*  */}

            <h3>Anquilossauro</h3>
            <p className={styles.comentario}>Lagarto rígido</p>
            <div className={styles.divImagem}>
                <p className={styles.textoImagemdois}>
                    O Anquilossauro (Ankylosaurus magniventris) foi um dos maiores dinossauros herbívoros blindados. Conhecido como "tanque de guerra" da pré-história, viveu no final do período Cretáceo (há 68 a 66 milhões de anos) na América do Norte. Era famoso pela carapaça de placas ósseas e pela cauda em forma de clava.
                </p>
                <img src="anquilossauro.webp" alt="Anquilossauro" className={styles.imagem}/>
            </div>
{/*  */}

            <h3>Mosassauro</h3>
            <p className={styles.comentario}>Lagarto do rio Mosa</p>
            <div className={styles.divImagem}>
                <img src="mosassauro.jpg" alt="Mosassauro" className={styles.imagem}/>
                <p className={styles.textoImagemdois}>
                    O Mosassauro (Mosasaurus) foi um gigantesco <strong>réptil marinho</strong>, e não um dinossauro. Ele viveu há cerca de 75 a 66 milhões de anos, no final do período Cretáceo. Considerado o superpredador dos oceanos, media entre 12 a 18 metros de comprimento e reinava alimentando-se de tubarões, peixes e outros répteis
                </p>
            </div>


            <h2 className={styles.titulo}>A extinção Cretáceo-Paleogeno</h2>

            <p className={styles.ultimoParagrafo}>
                A extinção do Cretáceo-Paleogeno (há cerca de 66 milhões de anos) foi um evento de extinção em massa que dizimou aproximadamente 75% das espécies da Terra, incluindo todos os dinossauros não-avianos. A principal causa consensual é o impacto de um asteroide massivo na Península de Yucatán, no México (a Cratera de Chicxulub).
            </p>

            <div className={styles.divImagem}>
                <img src="cratera.jpg" alt="Cratera de Chicxulub" className={styles.imagem}/>
            </div>
        </section>
    )
}

export default Paleontologia