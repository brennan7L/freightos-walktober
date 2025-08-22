export default function AdminPage() {
	return (
		<div className="space-y-8">
			<h2 className="text-2xl font-semibold">Admin (Prototype)</h2>
			<section className="space-y-2">
				<h3 className="text-xl font-semibold">Competition</h3>
				<div className="flex items-center gap-3">
					<label className="text-sm">Locked</label>
					<input type="checkbox" />
					<span className="text-sm text-gray-500">Lock prevents editing in production.</span>
				</div>
			</section>
			<section className="space-y-2">
				<h3 className="text-xl font-semibold">Teams</h3>
				<div className="border rounded p-4 space-y-3">
					<div className="flex gap-3">
						<input placeholder="Team name" className="border rounded px-2 py-1" />
						<input placeholder="Icon URL" className="border rounded px-2 py-1" />
						<input placeholder="Primary color (hex)" className="border rounded px-2 py-1" />
						<button className="bg-[#012d6f] text-white px-3 py-1.5 rounded">Add team</button>
					</div>
					<p className="text-sm text-gray-600">Teams are flexible-sized; enforced via UI.</p>
				</div>
			</section>
			<section className="space-y-2">
				<h3 className="text-xl font-semibold">Regions</h3>
				<ul className="list-disc ml-6 text-sm">
					<li>Americas</li>
					<li>APAC</li>
					<li>EMEA</li>
				</ul>
			</section>
		</div>
	);
}
