import "bootstrap/dist/css/bootstrap.min.css"
import "swiper/css";
import "./App.css";
import Banner from "./pages/Banner";
import Header from "./pages/Header";
import Main from "./pages/Main";
import Blogs from "./pages/Blogs";

function App() {
  return (
    <>
      <Header />
      <Banner />
      <Main/>
      <Blogs/>
    </>
  );
}

export default App;
