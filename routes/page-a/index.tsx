import { define } from "../../utils.ts";
import styles from './index.module.css';

export default define.page(function Home() {
    return (
    <main>
      <h1>page-a (CSS modules working as expected)</h1>
      <h2 class={styles.heading}>This heading should have a salmon background</h2>
    </main>
  );
});
