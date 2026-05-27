import styles from "./JurassicWorld.module.css";

const JurassicWorld = () => {
    return(
        <section className={styles.container}>
            <h2 className={styles.titulo}>A Ilha Nublar</h2>

            <p>
                A Ilha Nublar é a famosa ilha fictícia que serve como cenário principal para a franquia Jurassic Park e Jurassic World. Localizada a cerca de 190km a oeste da costa da Costa Rica, no Oceano Pacífico, a ilha é uma área vulcânica montanhosa que serviu como o berço e a atração central dos parques de dinossauros da InGen.
            </p>

            <p>
                Ela é frequentemente coberta por uma densa névoa de origem geotérmica. Tem aproximadamente 13km de largura e 27km de comprimento. Originalmente, foi concebida para ser um santuário de dinossauros controlados, com infraestrutura moderna que incluía o icônico Centro de Visitantes, a lagoa do Mosassauro e a rua principal de Jurassic World.
            </p>

            <p className={styles.ultimoParagrafo}> 
                No universo dos filmes, a ilha encontra um fim trágico e marcante. Após o colapso do Jurassic World, o vulcão adormecido da ilha (Monte Sibo) entra em erupção, devastando o ecossistema e dizimando grande parte da população de dinossauros remanescentes.
            </p>

            <div className={styles.divImagem}>
                <img src="ilha-nublar.webp" alt="Ilha Nublar" className={styles.imagem}/>
                <img src="ilha-nublar-dois.webp" alt="Ilha Nublar" className={styles.imagem}/>
            </div>

            <h2 className={styles.titulo}>O projeto E750</h2>

            <p> 
                Como tentativa de criar um dinossauro híbrido, o ambicioso doutor Wu fez a Scorpios Rex, uma iniciativa anterior à própria Indominus Rex. Ele uniu o DNA de várias espécies, incluindo o escorpião marinho, o que o conferiu características únicas, porém instáveis. Um de seus aspectos mais formidáveis, é o veneno que ele libera de seus espinhos e a sua capacidade de reprodução sem a necessidade de outra espécie, isto é, a reprodução assexuada.
            </p>

            <p className={styles.ultimoParagrafo}>
                Como resultado, o Doutor Wu congelou o dinossauro num túnel secreto, para que aquele mosntro não gerasse grandes problemas. Spoiler: Ele escapa e causa sim grandes problemas.
            </p>

            <div className={styles.divImagem}>
                <img src="scorpios-rex.webp" alt="Scorpios Rex" className={styles.imagem}/>
                <img src="indominus.webp" alt="Indominus Rex" className={styles.imagem}/>
            </div>

            <h2 className={styles.titulo}>A empresa rival de Masrani</h2>

            <p>
                Mantah Corp é uma empresa rival de bioengenharia e genética da InGen e Masrani Global na franquia Jurassic World. Principal antagonista em Jurassic World: Acampamento Jurássico (Camp Cretaceous), ela operava uma ilha secreta com biomas artificiais para clonar, estudar e testar dinossauros.
            </p>

            <p className={styles.ultimoParagrafo}>
                Com auxilio da paleoneurobióloga D. Mae Turner, a empresa alcançou grandes sucessos com a pesquisa relacionada à comunicação com os dinos, embora não soubesse as verdadeiras intenções de Kash, o chefão, insistente em atrapalhas os planos dos seis de nublar.
            </p>

            <div className={styles.divImagem}>
                <img src="mantah-corp.webp" alt="Emblema da Mantah Corp" className={styles.imagem}/>
            </div>
        </section>
    )
}

export default JurassicWorld