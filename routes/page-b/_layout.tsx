import { PageProps } from "fresh";
import styles from './index.module.css';

export default async function Layout(props: PageProps) {
	
	return (
		<>
            <h1 class={styles.heading}>This heading should have a salmon background (but doesn't because it's in _layout.tsx)</h1>
			<props.Component />
		</>
	);
}
