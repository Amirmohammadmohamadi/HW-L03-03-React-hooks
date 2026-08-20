import { useEffect, useState } from "react";
import styles from "./app.module.scss";
import Gallery from "./components/Gallery";
import Header from "./components/Header";
import { getData } from "./services/api/apiClient";
import CustomButton from "./components/CustomButton";

function App() {
  const [gallery, setGallery] = useState([]);
  const [perPage, setPerPage] = useState(8);

  const ACCESS_KEY = "9xlr-x58RaomeDlmOMr6DpTiyBMzAmA233O7NgA7RJo";

  useEffect(() => {
    getData(
      `https://api.unsplash.com/photos/?client_id=${ACCESS_KEY}&per_page=${perPage}`
    ).then((res) => {
      console.log(res);
      setGallery(res.data);
    });
  }, [perPage]);

  const handleClick = () => {
    setPerPage(prev => prev + 8);
    console.log(perPage);
  };

  return (
    <div className={styles.appWrapper}>
      <Header label="My Gallery" />
      {gallery.length!==0 ? <Gallery list={gallery}/> : <p className="mt-60">loading...</p>}
      <CustomButton label="See More..." onClick={handleClick} />
    </div>
  );
}

export default App;
