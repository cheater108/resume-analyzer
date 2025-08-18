import Navbar from "~/components/Navbar";
import type { Route } from "./+types/home";
import ResumeCard from "~/components/ResumeCard";
import { Link, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { usePuterStore } from "~/lib/puter";

export function meta({ }: Route.MetaArgs) {
	return [
		{ title: "Resume Analyzer" },
		{ name: "description", content: "Get AI resume insights" },
	];
}

export default function Home() {
	const { auth, kv } = usePuterStore();
	const [resumes, setResumes] = useState<Resume[]>([]);
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();

	useEffect(() => {
		if (!auth.isAuthenticated) navigate("/auth?next=/");
	}, [auth.isAuthenticated]);

	useEffect(() => {
		const loadResumes = async () => {
			setLoading(true);
			const resumes = await kv.list("resume:*", true) as KVItem[];

			const parsedResumes = resumes?.map((resume) => (
				JSON.parse(resume.value) as Resume
			))

			setResumes(parsedResumes || []);
			setLoading(false);
		}

		loadResumes();
	}, []);

	return (
		<main className="bg-[url('/images/bg-main.svg')] bg-cover">
			<Navbar />
			<section className="main-section">
				<div className="page-heading py-16">
					<h1>Get Your Resume Score & Ratings</h1>
					{!loading && resumes.length === 0 ? (
						<h2>No resumes found. Upload you first Resume.</h2>
					) : (
						<h2>Review your resume powered by AI</h2>
					)}
				</div>

				{loading && (
					<div className="flex flex-col items-center justify-center">
						<img src="/images/resume-scan-2.gif" alt="w-[200px]" />
					</div>
				)}

				{resumes.length > 0 && (
					<div className="resumes-section">
						{resumes.map((resume) => (
							<ResumeCard key={resume.id} resume={resume} />
						))}
					</div>
				)}

				{!loading && resumes.length === 0 && (
					<div className="flex flex-col items-center justify-center mt-10 gap-4">
						<Link to={"/upload"} className="primary-button w-fit test-xl font-semibold">
							Upload Resume
						</Link>
					</div>
				)}
			</section>
		</main>
	);
}
