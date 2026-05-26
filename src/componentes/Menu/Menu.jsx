import { Link } from "react-router";
import styles from "./Menu.module.css";
import MenuLink from "../MenuLink/MenuLink";

const Menu = () => {
    return(
        <header>
            <nav>
                <div className={styles.tituloContainer}>
                    <img src="jurassic-park.png" alt="Logo do Jurassic Park" className={styles.imagemJurassic}/>
                    <h1>Dino nerd</h1>
                </div>

                <div className={styles.linkContainer}>
                    <MenuLink to="/JurassicWorld">
                        Jurassic World
                    </MenuLink>
                    <MenuLink to="/Paleontologia">
                        Paleontologia
                    </MenuLink>
                    <MenuLink to="/SenhorDNA">
                        Senhor DNA
                    </MenuLink>
                </div>
            </nav>
        </header>
    )
}

export default Menu