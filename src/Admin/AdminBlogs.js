import { Link } from "react-router-dom";

function AdminBlogs() {
  return (
    <>
      <div className="admin-main-blogs">
        <div className="admin-blogs-header">
          <h2>Blogs</h2>
          <div className="add-blog-btn">
            <button className="add-btn2">
              <Link to="">Add Blogs +</Link>
            </button>
          </div>
        </div>

        <div className="blogs-container">
          <table>
            <thead>
              <tr>
                <th>Index</th>
                <th>Image</th>
                <th>Title</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>1</td>
                <td>
                  <img src="/img/b1.jpg" alt="profile" />
                </td>
                <td className="title">
                  Kegiatan Belajar Mengajar di Rumah 2020
                </td>
                <td className="description">
                  Lorem ipsum dolor sit amet adipcing ipsum dolor sit amet
                  adipcing aqua lorem
                </td>
                <td className="actions">
                  <Link>
                    <i className="fa-regular fa-pen-to-square"></i>
                  </Link>
                  <Link>
                    <i className="fa-solid fa-trash-can"></i>
                  </Link>
                </td>
              </tr>
              <tr>
                <td>2</td>
                <td>
                  <img src="/img/b2.png" alt="profile" />
                </td>
                <td className="title">Kegiatan Belajar Mengajar di Rumah</td>
                <td className="description">
                  Lorem ipsum dolor sit amet adipcing ipsum dolor sit amet
                  adipcing aqua lorem
                </td>
                <td className="actions">
                  <Link>
                    <i className="fa-regular fa-pen-to-square"></i>
                  </Link>
                  <Link>
                    <i className="fa-solid fa-trash-can"></i>
                  </Link>
                </td>
              </tr>
              <tr>
                <td>3</td>
                <td>
                  <img src="/img/b3.png" alt="profile" />
                </td>
                <td className="title">Belajar dirumah</td>
                <td className="description">
                  Lorem ipsum dolor sit amet adipcing ipsum dolor sit amet
                  adipcing aqua lorem
                </td>
                <td className="actions">
                  <Link>
                    <i className="fa-regular fa-pen-to-square"></i>
                  </Link>
                  <Link>
                    <i className="fa-solid fa-trash-can"></i>
                  </Link>
                </td>
              </tr>
              <tr>
                <td>4</td>
                <td>
                  <img src="/img/b4.jpg" alt="profile" />
                </td>
                <td className="title">Kegiatan Belajar Mengajar dirumah</td>
                <td className="description">
                  Lorem ipsum dolor sit amet adipcing ipsum dolor sit amet
                  adipcing aqua lorem
                </td>
                <td className="actions">
                  <Link>
                    <i className="fa-regular fa-pen-to-square"></i>
                  </Link>
                  <Link>
                    <i className="fa-solid fa-trash-can"></i>
                  </Link>
                </td>
              </tr>
              <tr>
                <td>5</td>
                <td>
                  <img src="/img/b5.jpg" alt="profile" />
                </td>
                <td className="title">Kegiatan Pembelajaran daring</td>
                <td className="description">
                  Lorem ipsum dolor sit amet adipcing ipsum dolor sit amet
                  adipcing aqua lorem
                </td>
                <td className="actions">
                  <Link>
                    <i className="fa-regular fa-pen-to-square"></i>
                  </Link>
                  <Link>
                    <i className="fa-solid fa-trash-can"></i>
                  </Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default AdminBlogs;
