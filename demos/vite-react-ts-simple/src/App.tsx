import { useState } from 'react';
import './App.css';

function App() {
	const title: string = 'React Typescript Demo';
	const [count, setCount] = useState(0);

	return (
		<div className="container">
			<h1>{title}</h1>
			<button
				type="button"
				className="counter"
				onClick={() => setCount(count => count + 1)}
			>
				Count is {count}
			</button>

			<button type="button" className="reset" onClick={() => setCount(0)}>
				Reset Count
			</button>
		</div>
	);
}

export default App;
