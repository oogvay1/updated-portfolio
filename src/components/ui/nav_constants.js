import styles from "./nav_constants.module.css"
import { constants } from "@/lib/constants"

export default function Nav_constants() {

  return (
    <>
      {Object.entries(constants.social_media).map((el, index) => (
        <div className={styles.so_media_wrapper} key={index}>
          <a target="_blank" href={el[1]}>{el[0]}</a>
        </div>
      ))}
    </>
  )
}
