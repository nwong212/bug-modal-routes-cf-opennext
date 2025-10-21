import Link from "next/link";

export default function Page() {
	return (
		<div className="grid place-items-center w-full h-full">
			a simple page.
			<Link href="/modal">Open the Modal</Link>
		</div>
	);
}
