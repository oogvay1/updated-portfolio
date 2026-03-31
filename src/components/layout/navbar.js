import styles from "./navbar.module.css";
import Nav_constants from "../ui/nav_constants";
import { constants } from "@/lib/constants";
import Nav_details from "../ui/nav_details";

export default function Navbar() {

  return (

    <>
      <nav className={styles.navbar}>
        <div className={styles.nav_flex}>

          <div>
            <a className={styles.main_page} href="/">
              <Nav_details data={constants.main_page} />
            </a>
          </div>

          <div>
            <ul className={styles.ul}>
              <Nav_constants />
            </ul>
          </div>

          <div>
            <Nav_details data={constants.location} />
          </div>

          <div>
            <h2>menu</h2>
          </div>

        </div>
      </nav>
    </>

  )
}
