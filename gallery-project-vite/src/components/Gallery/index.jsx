import styles from "./gallery.module.scss";

const Gallery = ({ list }) => {
  return (
    <div className={styles.galleryWrapper}>
      {list?.map((item, index) => (
        <img key={index} src={item.urls.full} className={styles.image} loading="lazy"/>
      ))}
    </div>
  );
};

export default Gallery;
