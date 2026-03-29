import React, { useId, useState } from "react";
import "./RegistrationForm.css";

const RegistrationForm = () => {
  const nameId = useId();
  const mailId = useId();
  const passId = useId();
  const ageId = useId();
  const cityId = useId();
  const [name, setName] = useState("");
  const [mail, setMail] = useState("");
  const [pass, setPass] = useState("");
  const [age, setAge] = useState("");
  const [city, setCity] = useState("");
  function handleChangeName(e) {
    setName(e.target.value);
  }
  function handleChangeMail(e) {
    setMail(e.target.value);
  }
  function handleChangePass(e) {
    setPass(e.target.value);
  }
  function handleChangeAge(e) {
    setAge(e.target.value);
  }
  function handleChangeCity(e) {
    setCity(e.target.value);
  }
  function handleSubmit(e) {
    e.preventDefault();
    const result = {
      Имя: name,
      Почта: mail,
      Пароль: pass,
      Возраст: age,
      Город: city,
    };
    console.log(result);
  }
  return (
    <div>
      <h1>Регистрация</h1>
      <form type="submit" onSubmit={handleSubmit} className="form">
        <label htmlFor={nameId}>Введите имя</label>
        <input type="text" id={nameId} onChange={handleChangeName} />
        <label htmlFor={mailId}>Введите почту</label>
        <input type="text" id={mailId} onChange={handleChangeMail} />
        <label htmlFor={passId}>Введите пароль</label>
        <input type="text" id={passId} onChange={handleChangePass} />
        <label htmlFor={ageId}>Введите возраст</label>
        <input type="text" id={ageId} onChange={handleChangeAge} />
        <label htmlFor={cityId}>Ввыдите город</label>
        <input type="text" id={cityId} onChange={handleChangeCity} />
        <button>Отправить</button>
      </form>
    </div>
  );
};

export default RegistrationForm;
