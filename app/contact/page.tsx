import React from "react";

export default function ContactPage() {
	return (
		<main style={{padding: '2rem'}}>
			<h1>Contact</h1>
			<p>If you&apos;d like to get in touch, send an email to <a href="mailto:hello@example.com">hello@example.com</a> or use the form below.</p>

			<form style={{maxWidth: 480, marginTop: '1rem'}} onSubmit={(e)=>{e.preventDefault(); alert('Form submitted (demo)');}}>
				<div style={{display:'flex', flexDirection:'column', gap:8}}>
					<label>
						Name
						<input name="name" type="text" style={{width:'100%', padding:8, marginTop:6}} />
					</label>
					<label>
						Email
						<input name="email" type="email" style={{width:'100%', padding:8, marginTop:6}} />
					</label>
					<label>
						Message
						<textarea name="message" rows={6} style={{width:'100%', padding:8, marginTop:6}} />
					</label>
					<button type="submit" style={{padding: '0.6rem 1rem', borderRadius:6}}>Send</button>
				</div>
			</form>
		</main>
	);
}
