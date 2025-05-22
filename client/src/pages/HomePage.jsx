import Navbar from "../layouts/navbar";
import SearchBanner from "../components/home/SearchBanner"
import CategoryList from "../components/home/CategoryList"


function HomePage () {
    return (
        <>
        <Navbar />
        <div>
            <SearchBanner />
            <CategoryList />
        </div>
        </>
        
    )
}

export default HomePage;