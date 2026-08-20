import CustomButton from "../CustomButton";
import styles from "./list.module.scss";

const List = ({ list, header , buttonClick}) => {

// const delete = (input)=> {
//     list
// }

  if (!list.length) return <div>loading...</div>;
  return (
    <table className={styles.listWrapper}>
      <thead>
        <tr>
          {header?.map((item) => (
            <th key={item}>{item}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {list?.map((item, index) => (
          <tr
            key={`${item.email}`}
            className={index === list.length - 1 ? styles.withoutBorder : ""}
          >
            <td>{index+1}</td>
            <td>{item.username}</td>
            <td>{item.email}</td>
            <td>
              <CustomButton label="delete" variant="secondry" onClick={()=>buttonClick(item.email)}/>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default List;
