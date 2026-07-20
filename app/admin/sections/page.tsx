import { SectionEditor } from "@/components/admin/section-editor";

// TODO: Replace with real DB query
const sections = [
	{
		id: "1",
		key: "hero",
		title: "Hero Section",
		content: {
			heading: "Danyal Ansari",
			subheading: "Fullstack Web Developer",
			description:
				"I build fast, scalable, and thoughtfully designed web applications.",
			statusText: "Available for opportunities",
		},
	},
	{
		id: "2",
		key: "about",
		title: "About Section",
		content: {
			paragraph1:
				"I'm Danyal Ansari, a Fullstack Web Developer based in India with a passion for building digital products.",
			paragraph2:
				"My approach is simple: understand the problem deeply before writing a single line of code.",
			paragraph3:
				"When I'm not coding, I'm exploring new technologies and contributing to side projects.",
		},
	},
	{
		id: "3",
		key: "skills",
		title: "Skills Section",
		content: {
			heading: "Technologies I work with",
			description:
				"A curated set of tools and technologies I use to build modern, scalable applications.",
		},
	},
	{
		id: "4",
		key: "contact",
		title: "Contact Section",
		content: {
			heading: "Let's work together",
			description:
				"Have a project in mind or just want to say hello? I'd love to hear from you.",
			email: "mh.danyalansari@gmail.com",
		},
	},
];

export default function AdminSectionsPage() {
	return (
		<div className="max-w-4xl space-y-6">
			<div>
				<h1
					className="text-2xl font-bold tracking-tight"
					style={{ color: "var(--color-text-primary)" }}
				>
					Site Sections
				</h1>
				<p
					className="text-sm mt-1"
					style={{ color: "var(--color-text-muted)" }}
				>
					Edit the content of your portfolio sections
				</p>
			</div>

			<SectionEditor sections={sections} />
		</div>
	);
}
