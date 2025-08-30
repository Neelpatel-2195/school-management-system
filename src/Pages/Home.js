import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="homepage">
        <div className="homefirst">
          <img src="img/headrebg1.png" alt="school" />
          <div className="homefirsttext">
            <h3>MOTTO</h3>
            <h1>SMP N 1 Cibadak (Cerdas Beretika) Ceria, Empati,</h1>
            <h1>Rational, Damai, Aktif, Sabar, Bersih, Elok, Tulus, Iman</h1>
            <h1>Konsiste, Amanah.</h1>
            <Link to="/contact">
              <button className="hfbtn">Contact Us</button>
            </Link>
          </div>
        </div>

        <div className="homesecond">
          <div className="homesecondimg">
            <img src="img/Image Video.png" alt="Image" />
          </div>
          <div className="homesecondtext">
            <h1>Sambutan Kepala sekolah</h1>
            <h1>SMP Negeri 1 Cibadak</h1>
            <h3>
              Puji dan syukur mari kita panjatkan kehadirat Allah SWT. Yang
              senantiasa dengan sifat kasih dan sayangnya banyak memberikan
              nikmat...
            </h3>
            <a href="">
              <button className="hsbtn">Contact Us</button>
            </a>
          </div>
        </div>

        <div className="homethird">
          <h1>Blogs</h1>
          <div className="homethirdblog">
            <div>
              <img src="img/bi1.png" alt="Blog1" />
              <h2>Fasilitas</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos,
                eum.
              </p>
            </div>
            <div>
              <img src="img/bi2.png" alt="Blog1" />
              <h2>Fasilitas</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos,
                eum.
              </p>
            </div>
            <div>
              <img src="img/bi3.png" alt="Blog1" />
              <h2>Fasilitas</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos,
                eum.
              </p>
            </div>
          </div>
        </div>

        <div className="homeforth">
          <h1>Our Best facultys</h1>

          <div class="slider">
            <div>
              <img src="img/obf1.png" alt="Image" />
              Aulo Sekolah
            </div>
            <div>
              <img src="img/obf2.png" alt="Image" />
              Kantin
            </div>
            <div>
              <img src="img/obf3.png" alt="Image" />
              SMPN 1 Cibadak
            </div>
            <div>
              <img src="img/obf4.png" alt="Image" />
              Halaman
            </div>
            <div>
              <img src="img/obf5.png" alt="Image" />
              Perpustakaan
            </div>
            <div>
              <img src="img/obf6.jpg" alt="Image" />
              Ruang Kelas
            </div>
            <div>
              <img src="img/obf7.jpg" alt="Image" />
              Lapangan
            </div>
          </div>
        </div>

        <div className="homefifth">
          <h1>Gallery</h1>
          <div class="homefifthimg">
            <div>
              <img src="img/hs3gph1.png" alt="Image" />
            </div>
            <div>
              <img src="img/hs3gph2.png" alt="Image" />
            </div>
            <div>
              <img src="img/hs3gph3.png" alt="Image" />
            </div>
            <div>
              <img src="img/hs3gph4.png" alt="Image" />
            </div>
            <div>
              <img src="img/hs3gph5.png" alt="Image" />
            </div>
            <div>
              <img src="img/hs3gph6.png" alt="Image" />
            </div>
          </div>
          <div class="homefifthbtn">
            <a href="">
              <button class="hfibtn">Lebih Lanjut</button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
