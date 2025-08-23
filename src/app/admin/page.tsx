import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function AdminPage() {
	return (
		<div className="space-y-8">
			<h2 className="text-2xl font-semibold">Admin (Prototype)</h2>
			<Card title="Competition" description="Toggle lock to prevent edits in production.">
				<div className="flex items-center gap-3">
					<label className="text-sm">Locked</label>
					<input type="checkbox" />
				</div>
			</Card>
			<Card title="Teams" description="Teams are flexible-sized; enforced via UI.">
				<div className="flex flex-wrap gap-3 items-end">
					<Input placeholder="Team name" />
					<Input placeholder="Icon URL" />
					<Input placeholder="Primary color (hex)" />
					<Button>Add team</Button>
				</div>
			</Card>
			<Card title="Regions">
				<ul className="list-disc ml-6 text-sm">
					<li>Americas</li>
					<li>APAC</li>
					<li>EMEA</li>
				</ul>
			</Card>
		</div>
	);
}
