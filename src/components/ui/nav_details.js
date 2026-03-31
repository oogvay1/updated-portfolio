import styles from "./nav_constants.module.css"

export default function Nav_details({ data }) {

  return (

    <>
      <div className={styles.text_wrapper}>
        <h2 className={styles.text}>{data}</h2>
      </div>
    </>

  )
}
