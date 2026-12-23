import { ReactNode } from "react"
import PageHeader from "@/components/utils/PageHeader";
import NavigationBottonBar from "@/components/utils/NavigationBottomBar";
const PageLayout=({children}:{children:ReactNode})=>{
    return(
        <div>
            <PageHeader/>
            <div className="px-4 pt-20 pb-30">
             {children}

            </div>
             <NavigationBottonBar/>
            </div>
    )
}
export default PageLayout;
