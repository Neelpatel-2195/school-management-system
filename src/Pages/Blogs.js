function Blog() {
  return (
    <>
      <section className="blogpage">
        <div className="blogfirst">
          <img src="img/headrebg1.png" alt="school" />
          <div class="blogfirsttext">
            <h1>Blogs</h1>
            <p>Beberapa Berita Pembelajaran SMP Negeri 1 Cibadak</p>
          </div>
        </div>

        <div className="blogsecond">
          <h1>Blogs</h1>
          <div className="blogsecondimg">
            <div>
              <img src="img/b1.jpg" alt="Image" />
              <h3>Kegiatan Nelajar MengaJar di Rumah 2020</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Cumque, natus! <span>Read More...</span>
              </p>
            </div>
            <div>
              <img src="img/b2.png" alt="Image" />
              <h3>Kegiatan Nelajar MengaJar di Rumah 2020</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Cumque, natus! <span>Read More...</span>
              </p>
            </div>
            <div>
              <img src="img/b3.png" alt="Image" />
              <h3>Belajar dirumah</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Cumque, natus! <span>Read More...</span>
              </p>
            </div>
          </div>
        </div>

        <div className="blogthird">
          <div className="blogthirdimg">
            <div class="leftimg">
              <img src="img/b4.jpg" alt="Image" />
            </div>
            <div class="righttext">
              <h1>Kegiatan Belajar Mengajar diRumah</h1>
              <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Dolores quasi praesentium, voluptas illum tenetur sunt commodi
                omnis, aut, cupiditate blanditiis esse modi eos nesciunt veniam!
                Laboriosam, at provident omnis et facere maxime officia, ipsam
                earum nobis ea quae debitis voluptatibus!
              </p>
              <a href="#">
                <button class="bbtn">Read More</button>
              </a>
            </div>
          </div>
        </div>

        <div className="blogforth">
          <div className="blogforthimg">
            <div>
              <img src="img/b1.jpg" alt="Image" />
              <h3>Kegiatan Nelajar MengaJar di Rumah 2020</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Cumque, natus! <span>Read More...</span>
              </p>
            </div>
            <div>
              <img src="img/b2.png" alt="Image" />
              <h3>Kegiatan Nelajar MengaJar di Rumah 2020</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Cumque, natus! <span>Read More...</span>
              </p>
            </div>
            <div>
              <img src="img/b3.png" alt="Image" />
              <h3>Belajar dirumah</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Cumque, natus! <span>Read More...</span>
              </p>
            </div>
            <div>
              <img src="img/b5.jpg" alt="Image" />
              <h3>Belajar dirumah</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Cumque, natus! <span>Read More...</span>
              </p>
            </div>
          </div>
        </div>

        <div className="blogfifth">
          <h1>Recent Post</h1>
          <input
            type="text"
            name="post1"
            id="post1"
            placeholder="Belajar di rumah"
          />
          <input
            type="text"
            name="post2"
            id="post2"
            placeholder="Belajar Sehari di Luar di kelas SMPN1 Cibadak"
          />
          <br />
          <br />
          <input
            type="text"
            name="post3"
            id="post3"
            placeholder="Kegiatan Belajar Mengajar di rumah"
          />
          <input
            type="text"
            name="post4"
            id="post4"
            placeholder="Kegiatan Belajar Mengajar di Rumah 2020"
          />
        </div>
      </section>
    </>
  );
}

export default Blog;
