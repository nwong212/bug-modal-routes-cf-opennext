import Link from "next/link";

export default function Page() {
	return (
		<div className="absolute inset-0 bg-[--alpha(white/30%)] grid place-content-center backdrop-blur-[2px]">
			<strong>The Modal is Open</strong>
			<Link href="/">Close Modal</Link>
		</div>
	);
}
