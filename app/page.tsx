import Hero from '../components/Hero'
import About from '../components/About'
import LearnTools from '../components/LearnTools'
import BuiltBy from '../components/BuiltBy'
import HowItWorks from '../components/HowItWorks'
import CTA from '../components/CTA'
import SiteFooter from '../components/SiteFooter'

export default function Page() {
	return (
		<main id="top" className="bg-black min-h-screen flex flex-col gap-0">
			<Hero />
			<About />
			<LearnTools />
			<BuiltBy />
			<HowItWorks />
			<CTA />
			<SiteFooter />
		</main>
	);
}
