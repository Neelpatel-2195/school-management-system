import { Link } from "react-router-dom";

function Footer() {
  return (
    <>
      <div className="footer">
        <div className="bottom">
          <div className="first">
            <a href="">
              <img src="img/logo.png" alt="Logo" />
            </a>
            <br />
            <br />

            <p>
              Jl. Siliwangi No 123, Cibadak, Cibadak, Sukabumi,
              <br />
              Jawa Barat 43351, Indonesia, (0266)531333
            </p>
            <h2>info@smpn1cibadak.sch.id</h2>
            <h2>smpn1cbd_kabsi@yahoo.co.id</h2>
          </div>

          <div className="second">
            <h1 className="footerheader">Jelajah</h1>
            <a href="" style={{ textDecoration: "none", color: "#3A4E50" }}>
              <h2>Sambutan</h2>
            </a>
            <a href="" style={{ textDecoration: "none", color: "#3A4E50" }}>
              <h2>Profil Sekolah</h2>
            </a>
            <a href="" style={{ textDecoration: "none", color: "#3A4E50" }}>
              <h2>Berita</h2>
            </a>
            <a href="" style={{ textDecoration: "none", color: "#3A4E50" }}>
              <h2>Galeri</h2>
            </a>
          </div>

          <div className="third">
            <h1 className="footerheader">Halaman Umum</h1>
            <a href="" style={{ textDecoration: "none", color: "#3A4E50" }}>
              <h2>Data Guru</h2>
            </a>
            <a href="" style={{ textDecoration: "none", color: "#3A4E50" }}>
              <h2>PPDM SMPN 1 Cibadak</h2>
            </a>
            <a href="" style={{ textDecoration: "none", color: "#3A4E50" }}>
              <h2>Panduan PPDB</h2>
            </a>
            <a href="" style={{ textDecoration: "none", color: "#3A4E50" }}>
              <h2>Lokasi</h2>
            </a>
            <a href="" style={{ textDecoration: "none", color: "#3A4E50" }}>
              <h2>Kontak</h2>
            </a>
          </div>

          <div className="forth">
            <h1 className="footerheader">Media Sosial</h1>
            <a href="https://www.linkedin.com">
              <i class="fa-brands fa-linkedin-in"></i>
            </a>
            <a href="https://www.facebook.com">
              <i class="fa-brands fa-facebook-f"></i>
            </a>
            <a href="https://www.instagram.com">
              <i class="fa-brands fa-instagram"></i>
            </a>
          </div>
        </div>
        <br />
        <br />
        <hr />
        <p class="copyright">
          Copyright © SMP Negeri 1 Cibadak. All right Reserved. Hosting By
          IDCloudHost
        </p>
      </div>
    </>
  );
}

export default Footer;
