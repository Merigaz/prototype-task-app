import LogoFacebook from "@/components/logos_svg/LogoFacebook";
import LogoGoogle from "@/components/logos_svg/LogoGoogle";
import LogoMatrix from "@/components/logos_svg/LogoMatrix";
import LogoOutlook from "@/components/logos_svg/LogoOutlook";
import { buttonVariants } from "@/components/ui/button";

export default function LoginPage() {
	return (
		<div className="flex flex-col justify-center items-center h-[calc(100dvh-2rem)] pt-section px-gutter-xl gap-gutter-xl">
			<div className="flex flex-col justify-center items-center gap-gutter-md pt-gutter-sm">
				<LogoMatrix />
				<div className="flex flex-col justify-center items-center gap-gutter-xs">
					<h1 className="text-headline-lg font-display text-on-surface-">
						Login in Matrix
					</h1>
					<p className="text-body-md font-body text-on-surface-variant">
						Sign in to manage your personal tasks
					</p>
				</div>
			</div>
			<div className="w-full flex flex-col gap-gutter-sm">
				<a href="#" className={buttonVariants({ variant: "link", size: "lg" })}>
					<LogoGoogle />
					Continue with Google
				</a>
				<a href="#" className={buttonVariants({ variant: "link", size: "lg" })}>
					<LogoFacebook />
					Continue with Facebook
				</a>
				<a href="#" className={buttonVariants({ variant: "link", size: "lg" })}>
					<LogoOutlook />
					Continue with Outlook
				</a>
			</div>
			<div className="flex flex-row items-center w-full gap-gutter-md">
				<div className="h-px w-full bg-outline-variant"></div>
				<span className="text-label-sm shrink-0 text-secondary font-body">
					OR USE EMAIL
				</span>
				<div className="h-px w-full bg-outline-variant"></div>
			</div>
		</div>
	);
}
