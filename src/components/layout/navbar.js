import styles from "./navbar.module.css";
import Nav_constants from "../ui/nav_constants";

export default function Navbar() {

  return (

    <>
      <nav className={styles.navbar}>
        <div className={styles.nav_flex}>

          <div>
            <a href="/">alibekov azimbek</a>
          </div>

          <div>
            <ul className={styles.ul}>
              <a href="">twitter</a>
              <a href="">gitHub</a>
              <a href="">dribbble</a>
              <a href="">linkedIn</a>
              <Nav_constants />
            </ul>
          </div>

          <div>
            <h2>tashkent, uzbekistan</h2>
          </div>

          <div>
            <h2>menu</h2>
          </div>

        </div>
      </nav>
    </>

  )
}
