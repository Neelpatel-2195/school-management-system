import { Link } from "react-router-dom";

function AdminGallery() {
  return (
    <>
      <div className="admin-main-gallery">
        <div className="admin-gallery-header">
          <h2>Gallery Images</h2>
          <div className="add-image-btn">
            <button className="add-btn">
              <Link to="">Add Image +</Link>
            </button>
          </div>
        </div>

        <div className="admin-gallery-grid">
          <div className="admin-gallery-item">
            <img src="/img/gs1gph1.png" alt="Gallery-image" />
            <button className="admin-delete-btn">
              Delete Image <i className="fa-solid fa-trash-can"></i>
            </button>
          </div>
          <div className="admin-gallery-item">
            <img src="/img/gs1gph2.png" alt="Gallery-image" />
            <button className="admin-delete-btn">
              Delete Image <i className="fa-solid fa-trash-can"></i>
            </button>
          </div>
          <div className="admin-gallery-item">
            <img src="/img/gs1gph3.png" alt="Gallery-image" />
            <button className="admin-delete-btn">
              Delete Image <i className="fa-solid fa-trash-can"></i>
            </button>
          </div>
          <div className="admin-gallery-item">
            <img src="/img/gs1gph4.png" alt="Gallery-image" />
            <button className="admin-delete-btn">
              Delete Image <i className="fa-solid fa-trash-can"></i>
            </button>
          </div>
          <div className="admin-gallery-item">
            <img src="/img/gs1gph5.png" alt="Gallery-image" />
            <button className="admin-delete-btn">
              Delete Image <i className="fa-solid fa-trash-can"></i>
            </button>
          </div>
          <div className="admin-gallery-item">
            <img src="/img/gs1gph6.png" alt="Gallery-image" />
            <button className="admin-delete-btn">
              Delete Image <i className="fa-solid fa-trash-can"></i>
            </button>
          </div>
          <div className="admin-gallery-item">
            <img src="/img/gs1gph7.png" alt="Gallery-image" />
            <button className="admin-delete-btn">
              Delete Image <i className="fa-solid fa-trash-can"></i>
            </button>
          </div>
          <div className="admin-gallery-item">
            <img src="/img/gs1gph8.png" alt="Gallery-image" />
            <button className="admin-delete-btn">
              Delete Image <i className="fa-solid fa-trash-can"></i>
            </button>
          </div>
          <div className="admin-gallery-item">
            <img src="/img/gs1gph9.png" alt="Gallery-image" />
            <button className="admin-delete-btn">
              Delete Image <i className="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminGallery;
