import { Footer } from "@/components/layouts/footer";
import { Header } from "@/components/layouts/header";
import {ProgressBar} from "@/components/shared/progress-bar";


export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
         <ProgressBar />
            <Header />
                {children}
            <Footer />
        </>
    )
}
