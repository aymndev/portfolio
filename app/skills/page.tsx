import React from "react";

export default function SkillsPage(){
	const skills = [
		'JavaScript',
		'TypeScript',
		'React',
		'Next.js',
		'CSS / HTML',
		'Node.js'
	];

	return (
		<main style={{padding: '2rem'}}>
			<h1>Skills</h1>
			<p>Here are some of my professional skills:</p>
			<ul>
				{skills.map(s => (
					<li key={s} style={{margin: '0.4rem 0'}}>{s}</li>
				))}
			</ul>
		</main>
	);
}
