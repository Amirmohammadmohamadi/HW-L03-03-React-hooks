import { useState } from "react";
import styles from "./app.module.scss";
import CustomButton from "./components/CustomButton";
import CustomInput from "./components/CustomInput";
import { getData } from "./services/apiClient";
import { useEffect } from "react";
import List from "./components/List";

function App() {
  const [users, setUsers] = useState([]);
  const [values, setValues] = useState({
    username: "",
    email: "",
  });

  useEffect(() => {
    getData("https://jsonplaceholder.typicode.com/users").then((response) =>
      setUsers(response.data)
    );
  }, []);

  const handleChange = (e, tag) => {
    if (tag === "username") setValues({ ...values, username: e.target.value });
    if (tag === "email") setValues({ ...values, email: e.target.value });
  };

  const addItem = () => {
    setUsers([
      ...users,
      { id: users.length + 1, username: values.username, email: values.email },
    ]);
    setValues({ username: "", email: "" });
  };

  const deleteItem = (input)=> {
    setUsers(users.filter(item => item.email !== input));
  }

  return (
    <div className={styles.appWrapper}>
      <div className={styles.inerWrapper}>
        <div className={styles.inputWrapper}>
          <CustomInput
            placeholder="Username"
            value={values.username}
            onChange={(e) => handleChange(e, "username")}
          />
          <CustomInput
            placeholder="Email"
            value={values.email}
            onChange={(e) => handleChange(e, "email")}
          />
          <CustomButton label="Add" onClick={addItem} />
        </div>
        <List list={users} header={["ID", "USERNAME", "EMAIL"]} buttonClick={deleteItem}/>
      </div>
    </div>
  );
}

export default App;
