import style from "./Teachers.module.css";
import axios from "axios";
import { useEffect, useState } from "react";

function Teacher() {
  const [teacherData, setTeacherData] = useState([]);

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = () => {
    axios
      .get("https://schoolproject.osapplications.com/api/all-teacher-show")
      .then((response) => {
        console.log(response.data);
        setTeacherData(response.data[0]);
      })
      .catch((error) => {
        console.log(error);
        alert("Failed");
      });
  };
  return (
    <>
      <section className="teacherpage">
        <div className="teacherfirst">
          <img src="img/headrebg1.png" alt="school" />

          <div className="teacherfirsttext">
            <h1>Our Best Facultys</h1>
            <p>Data Guru - Guru SMP Negeri 1 Cibadak</p>
          </div>
        </div>

        <div className="teachersecond">
          <div className="teachersecondsearch">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input
              type="search"
              id="gsearch"
              name="gsearch"
              placeholder="Search Teacher"
            />
          </div>
        </div>
        <hr />

        <div className={style.adminTeacherConatainer}>
          <ul className={style.adminTeacherList}>
            {teacherData.map((teacher, index) => (
              <li className={style.adminTeacherCard} key={index}>
                <img
                  src={`https://schoolproject.osapplications.com/images/${teacher.profile}`}
                  className={style.teacherImg}
                  alt={`Profile ${index + 1}`}
                />
                <div className={style.adminTeacherInfo}>
                  <h3>{teacher.name}</h3>
                  <p>
                    <strong>Phone:</strong> {teacher.Phone}{" "}
                  </p>
                  <p>
                    <strong>Address:</strong> {teacher.address}{" "}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export default Teacher;
