import { define } from "../utils.ts";
import styles from './index.module.css';

export default define.page(function Home() {
  return (
    <div>
      <h1 class={styles.heading}>This heading should have a salmon background</h1>
      <a href="/page-a">page-a (CSS modules working as expected)</a>
      <br />
      <a href="/page-b">page-b (CSS modules not working inside _layout)</a>
    </div>
  );
});
